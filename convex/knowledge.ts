import { v } from "convex/values";
import { internal } from "./_generated/api";
import type { Id } from "./_generated/dataModel";
import { action, internalQuery } from "./_generated/server";
import { countryCodeValidator } from "./schema";

const EMBEDDING_DIMENSIONS = 768;

const hydratedChunkValidator = v.object({
  id: v.id("knowledgeChunks"),
  documentId: v.string(),
  chunkIndex: v.number(),
  page: v.union(v.number(), v.null()),
  section: v.union(v.string(), v.null()),
  text: v.string(),
});

type HydratedChunk = {
  id: Id<"knowledgeChunks">;
  documentId: string;
  chunkIndex: number;
  page: number | null;
  section: string | null;
  text: string;
};

export const getChunksByIds = internalQuery({
  args: {
    ids: v.array(v.id("knowledgeChunks")),
  },
  returns: v.array(hydratedChunkValidator),
  handler: async (ctx, args) => {
    const docs = await Promise.all(args.ids.map((id) => ctx.db.get(id)));
    const results: HydratedChunk[] = [];
    for (const doc of docs) {
      if (!doc) continue;
      results.push({
        id: doc._id,
        documentId: doc.documentId,
        chunkIndex: doc.chunkIndex,
        page: doc.page,
        section: doc.section,
        text: doc.text,
      });
    }
    return results;
  },
});

export const searchChunks = action({
  args: {
    embedding: v.array(v.float64()),
    limit: v.optional(v.number()),
    documentId: v.optional(v.string()),
    country: v.optional(countryCodeValidator),
  },
  returns: v.array(
    v.object({
      documentId: v.string(),
      chunkIndex: v.number(),
      page: v.union(v.number(), v.null()),
      section: v.union(v.string(), v.null()),
      text: v.string(),
      score: v.number(),
    }),
  ),
  handler: async (ctx, args) => {
    if (args.embedding.length !== EMBEDDING_DIMENSIONS) {
      throw new Error(
        `Expected ${EMBEDDING_DIMENSIONS}-dimensional embedding vector`,
      );
    }

    const limit = Math.min(Math.max(Math.floor(args.limit ?? 5), 1), 10);
    const documentId = args.documentId;
    const targetCountry = args.country;

    let hits = targetCountry
      ? await ctx.vectorSearch("knowledgeChunks", "by_embedding", {
          vector: args.embedding,
          limit,
          filter: (q) => q.eq("country", targetCountry),
        })
      : [];

    if (hits.length === 0) {
      hits = await ctx.vectorSearch("knowledgeChunks", "by_embedding", {
        vector: args.embedding,
        limit,
        ...(documentId
          ? { filter: (q) => q.eq("documentId", documentId) }
          : {}),
      });
    }

    if (hits.length === 0) {
      return [];
    }

    const docs: HydratedChunk[] = await ctx.runQuery(
      internal.knowledge.getChunksByIds,
      { ids: hits.map((hit) => hit._id) },
    );
    const docById = new Map(docs.map((doc) => [doc.id, doc]));

    const ranked = [];
    for (const hit of hits) {
      const doc = docById.get(hit._id);
      if (!doc) continue;
      ranked.push({
        documentId: doc.documentId,
        chunkIndex: doc.chunkIndex,
        page: doc.page,
        section: doc.section,
        text: doc.text,
        score: hit._score,
      });
    }

    return ranked;
  },
});
