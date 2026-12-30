import { api } from "@convex/_generated/api";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { fetchAction } from "convex/nextjs";
import {
  type CountryCode,
  normalizeCountryCode,
  resolveCountryFromHeader,
} from "@/lib/country";
import {
  buildSystemPrompt,
  type ChatTurn,
  DEFAULT_EMBEDDING_MODEL,
  DEFAULT_GROQ_MODEL,
  embedTextWithGemini,
  generateGroqReply,
  MIN_CHUNK_SCORE,
  type RetrievedChunk,
  UpstreamApiError,
} from "@/lib/rag";

const MAX_HISTORY_MESSAGES = 6;
const MAX_MESSAGE_CHARS = 600;
const RATE_LIMIT_PERIOD_SECONDS = 60;

function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) {
    return cfIp;
  }
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) {
      return first;
    }
  }
  return "unknown";
}

function readEnvVar(
  name: string,
  cfEnv: Record<string, unknown> | null,
): string | undefined {
  const fromProcess = process.env[name];
  if (fromProcess) {
    return fromProcess;
  }
  const fromCf = cfEnv?.[name];
  return typeof fromCf === "string" && fromCf.length > 0 ? fromCf : undefined;
}

function parseMessages(raw: unknown): ChatTurn[] | null {
  if (!raw || typeof raw !== "object" || !("messages" in raw)) {
    return null;
  }

  const candidate = (raw as { messages: unknown }).messages;
  if (!Array.isArray(candidate) || candidate.length === 0) {
    return null;
  }

  const sanitized: ChatTurn[] = [];
  for (const item of candidate) {
    if (!item || typeof item !== "object") {
      return null;
    }
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if (
      (role !== "user" && role !== "assistant") ||
      typeof content !== "string"
    ) {
      return null;
    }
    const trimmed = content.trim();
    if (!trimmed) {
      continue;
    }
    if (role === "user" && trimmed.length > MAX_MESSAGE_CHARS) {
      return null;
    }
    sanitized.push({
      role,
      content: trimmed.slice(0, 1200),
    });
  }

  const recent = sanitized.slice(-MAX_HISTORY_MESSAGES);
  const last = recent.at(-1);
  if (last?.role !== "user") {
    return null;
  }

  return recent;
}

export async function POST(request: Request) {
  let cfEnv: CloudflareEnv | null = null;
  try {
    const context = await getCloudflareContext({ async: true });
    cfEnv = context.env;
  } catch {
    cfEnv = null;
  }

  if (cfEnv?.CHAT_RATE_LIMITER) {
    const clientIp = getClientIp(request);
    const { success } = await cfEnv.CHAT_RATE_LIMITER.limit({ key: clientIp });
    if (!success) {
      return Response.json(
        {
          error:
            "Too many requests. Wait a minute before asking another question.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(RATE_LIMIT_PERIOD_SECONDS),
          },
        },
      );
    }
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const messages = parseMessages(body);
  if (!messages) {
    return Response.json(
      {
        error: `Provide a non-empty question of at most ${MAX_MESSAGE_CHARS} characters.`,
      },
      { status: 400 },
    );
  }

  const bodyCountry =
    body && typeof body === "object" && "country" in body
      ? normalizeCountryCode((body as { country?: unknown }).country)
      : null;
  const country: CountryCode =
    bodyCountry ??
    resolveCountryFromHeader(request.headers.get("cf-ipcountry"));

  const envRecord = cfEnv as Record<string, unknown> | null;
  const geminiApiKey = readEnvVar("GEMINI_API_KEY", envRecord);
  const groqApiKey = readEnvVar("GROQ_API_KEY", envRecord);
  if (!geminiApiKey || !groqApiKey) {
    return Response.json(
      { error: "Assistant service is not configured yet." },
      { status: 503 },
    );
  }

  const latestQuestion = messages[messages.length - 1].content;
  const embeddingModel =
    readEnvVar("GEMINI_EMBEDDING_MODEL", envRecord) || DEFAULT_EMBEDDING_MODEL;
  const groqModel = readEnvVar("GROQ_MODEL", envRecord) || DEFAULT_GROQ_MODEL;

  try {
    const queryEmbedding = await embedTextWithGemini(
      latestQuestion,
      geminiApiKey,
      "RETRIEVAL_QUERY",
      embeddingModel,
    );

    let chunks: RetrievedChunk[];
    try {
      chunks = await fetchAction(api.knowledge.searchChunks, {
        embedding: queryEmbedding,
        limit: 5,
        country,
      });
    } catch {
      chunks = await fetchAction(api.knowledge.searchChunks, {
        embedding: queryEmbedding,
        limit: 5,
      });
    }

    const relevantChunks = chunks.filter(
      (chunk) => chunk.score >= MIN_CHUNK_SCORE,
    );
    const systemPrompt = buildSystemPrompt(relevantChunks, country);
    const reply = await generateGroqReply(
      messages,
      systemPrompt,
      groqApiKey,
      groqModel,
    );

    return Response.json({ reply });
  } catch (error) {
    const assistantLabel =
      country === "lk"
        ? "Enigma AI"
        : country === "uk" || country === "eg"
          ? "PlymHack Assistant"
          : "PlymHack AI";
    if (error instanceof UpstreamApiError && error.status === 429) {
      return Response.json(
        {
          error: `${assistantLabel} is busy right now. Try again in a moment.`,
        },
        { status: 429 },
      );
    }

    return Response.json(
      {
        error: `${assistantLabel} could not answer right now. Try again in a moment.`,
      },
      { status: 502 },
    );
  }
}
