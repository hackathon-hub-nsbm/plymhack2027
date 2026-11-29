import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { extname, resolve } from "node:path";
import { extractText, getDocumentProxy } from "unpdf";

const EMBEDDING_DIMENSIONS = 768;
const DEFAULT_EMBEDDING_MODEL = "gemini-embedding-001";
const CHUNK_TARGET_CHARS = 1200;
const CHUNK_OVERLAP_CHARS = 200;
const BATCH_SIZE = 20;

function loadEnvFile(filePath) {
  const vars = {};
  if (!existsSync(filePath)) {
    return vars;
  }
  const content = readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    vars[key] = value;
  }
  return vars;
}

function parseArgs(argv) {
  let filePath = null;
  let documentId = "delegate-booklet";
  let prod = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--prod") {
      prod = true;
    } else if (arg === "--doc") {
      const next = argv[i + 1];
      if (!next) {
        throw new Error("Missing value after --doc");
      }
      documentId = next;
      i += 1;
    } else if (arg.startsWith("-")) {
      throw new Error(`Unknown flag: ${arg}`);
    } else if (!filePath) {
      filePath = arg;
    } else {
      throw new Error(`Unexpected argument: ${arg}`);
    }
  }

  if (!filePath) {
    throw new Error(
      "Usage: bun run ingest:booklet <path-to-pdf-or-txt> [--doc delegate-booklet] [--prod]",
    );
  }

  return {
    filePath: resolve(process.cwd(), filePath),
    documentId,
    prod,
  };
}

function deriveConvexDeployment(envLocal) {
  if (process.env.CONVEX_DEPLOYMENT) {
    return process.env.CONVEX_DEPLOYMENT;
  }
  if (envLocal.CONVEX_DEPLOYMENT) {
    return envLocal.CONVEX_DEPLOYMENT;
  }
  const convexUrl =
    process.env.NEXT_PUBLIC_CONVEX_URL || envLocal.NEXT_PUBLIC_CONVEX_URL;
  if (!convexUrl) {
    return undefined;
  }
  try {
    const host = new URL(convexUrl).hostname;
    const slug = host.split(".")[0];
    return slug ? `dev:${slug}` : undefined;
  } catch {
    return undefined;
  }
}

function normalizeVector(values) {
  let sumSq = 0;
  for (const value of values) {
    sumSq += value * value;
  }
  const norm = Math.sqrt(sumSq);
  if (norm === 0) {
    return values;
  }
  return values.map((value) => value / norm);
}

function cleanText(raw) {
  return raw
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function detectSection(chunkText) {
  const firstLine = chunkText.split("\n")[0]?.trim() ?? "";
  if (!firstLine) return null;
  if (firstLine.startsWith("#")) {
    return firstLine.replace(/^#+\s*/, "").slice(0, 120) || null;
  }
  if (
    firstLine.length >= 3 &&
    firstLine.length <= 80 &&
    firstLine === firstLine.toUpperCase() &&
    /[A-Z]/.test(firstLine)
  ) {
    return firstLine;
  }
  return null;
}

function splitTextIntoChunks(text) {
  const normalized = cleanText(text);
  if (!normalized) {
    return [];
  }
  if (normalized.length <= CHUNK_TARGET_CHARS) {
    return [normalized];
  }

  const chunks = [];
  let start = 0;
  while (start < normalized.length) {
    let end = Math.min(start + CHUNK_TARGET_CHARS, normalized.length);
    if (end < normalized.length) {
      const windowText = normalized.slice(start, end);
      const paragraphBreak = windowText.lastIndexOf("\n\n");
      const sentenceBreak = Math.max(
        windowText.lastIndexOf(". "),
        windowText.lastIndexOf("! "),
        windowText.lastIndexOf("? "),
      );
      const spaceBreak = windowText.lastIndexOf(" ");

      if (paragraphBreak > CHUNK_TARGET_CHARS * 0.5) {
        end = start + paragraphBreak;
      } else if (sentenceBreak > CHUNK_TARGET_CHARS * 0.5) {
        end = start + sentenceBreak + 1;
      } else if (spaceBreak > CHUNK_TARGET_CHARS * 0.5) {
        end = start + spaceBreak;
      }
    }

    const piece = normalized.slice(start, end).trim();
    if (piece) {
      chunks.push(piece);
    }
    if (end >= normalized.length) {
      break;
    }
    start = Math.max(end - CHUNK_OVERLAP_CHARS, start + 1);
  }

  return chunks;
}

async function extractDocumentPages(filePath) {
  const extension = extname(filePath).toLowerCase();
  if (extension === ".pdf") {
    const buffer = readFileSync(filePath);
    const pdf = await getDocumentProxy(new Uint8Array(buffer));
    const { text } = await extractText(pdf, { mergePages: false });
    return text.map((pageText, index) => ({
      page: index + 1,
      text: pageText,
    }));
  }

  if (extension === ".md" || extension === ".txt") {
    return [
      {
        page: null,
        text: readFileSync(filePath, "utf8"),
      },
    ];
  }

  throw new Error(
    `Unsupported file extension "${extension}". Use .pdf, .md, or .txt.`,
  );
}

async function embedBatchWithGemini(texts, apiKey, model) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:batchEmbedContents`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        requests: texts.map((text) => ({
          model: `models/${model}`,
          content: {
            parts: [{ text }],
          },
          taskType: "RETRIEVAL_DOCUMENT",
          outputDimensionality: EMBEDDING_DIMENSIONS,
        })),
      }),
    },
  );

  if (!response.ok) {
    throw new Error(
      `Gemini batchEmbedContents failed (${response.status}): ${await response.text()}`,
    );
  }

  const data = await response.json();
  const embeddings = data.embeddings;
  if (!Array.isArray(embeddings) || embeddings.length !== texts.length) {
    throw new Error("Gemini returned an unexpected number of embeddings");
  }

  return embeddings.map((entry) => {
    const values = entry?.values;
    if (!Array.isArray(values) || values.length !== EMBEDDING_DIMENSIONS) {
      throw new Error(
        `Expected ${EMBEDDING_DIMENSIONS}-dimensional embedding vector`,
      );
    }
    return normalizeVector(values);
  });
}

function convexRun(fnName, argsObj, options) {
  const cliArgs = ["convex", "run"];
  if (options.prod) {
    cliArgs.push("--prod");
  }
  cliArgs.push(fnName, JSON.stringify(argsObj));

  const env = { ...process.env };
  if (options.convexDeployment) {
    env.CONVEX_DEPLOYMENT = options.convexDeployment;
  }

  const output = execFileSync("bunx", cliArgs, {
    encoding: "utf8",
    env,
    maxBuffer: 20 * 1024 * 1024,
  }).trim();

  const jsonStart = output.search(/[{["\d-]/);
  return JSON.parse(jsonStart >= 0 ? output.slice(jsonStart) : output);
}

async function main() {
  const { filePath, documentId, prod } = parseArgs(process.argv.slice(2));
  if (!existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }

  const envLocal = loadEnvFile(resolve(process.cwd(), ".env.local"));
  const geminiApiKey = process.env.GEMINI_API_KEY || envLocal.GEMINI_API_KEY;
  if (!geminiApiKey) {
    throw new Error(
      "GEMINI_API_KEY is required in the environment or .env.local",
    );
  }

  const embeddingModel =
    process.env.GEMINI_EMBEDDING_MODEL ||
    envLocal.GEMINI_EMBEDDING_MODEL ||
    DEFAULT_EMBEDDING_MODEL;
  const convexDeployment = deriveConvexDeployment(envLocal);

  const pages = await extractDocumentPages(filePath);
  const rawChunks = [];
  let chunkIndex = 0;

  for (const entry of pages) {
    const parts = splitTextIntoChunks(entry.text);
    for (const part of parts) {
      rawChunks.push({
        documentId,
        chunkIndex,
        page: entry.page,
        section: detectSection(part),
        text: part,
      });
      chunkIndex += 1;
    }
  }

  if (rawChunks.length === 0) {
    throw new Error(`No extractable text found in ${filePath}`);
  }

  const embeddedChunks = [];
  for (let i = 0; i < rawChunks.length; i += BATCH_SIZE) {
    const slice = rawChunks.slice(i, i + BATCH_SIZE);
    const vectors = await embedBatchWithGemini(
      slice.map((item) => item.text),
      geminiApiKey,
      embeddingModel,
    );
    for (let j = 0; j < slice.length; j += 1) {
      embeddedChunks.push({
        ...slice[j],
        embedding: vectors[j],
      });
    }
  }

  let totalDeleted = 0;
  let hasMore = true;
  while (hasMore) {
    const cleared = convexRun(
      "knowledgeAdmin:clearDocumentChunks",
      { documentId },
      { prod, convexDeployment },
    );
    totalDeleted += cleared.deleted;
    hasMore = Boolean(cleared.hasMore);
  }

  let totalInserted = 0;
  for (let i = 0; i < embeddedChunks.length; i += BATCH_SIZE) {
    const batch = embeddedChunks.slice(i, i + BATCH_SIZE);
    const result = convexRun(
      "knowledgeAdmin:insertChunksBatch",
      { chunks: batch },
      { prod, convexDeployment },
    );
    totalInserted += result.inserted;
  }

  console.log(
    `Ingested ${filePath} as "${documentId}": ${pages.length} page(s), cleared ${totalDeleted} old chunk(s), inserted ${totalInserted} chunk(s).`,
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
