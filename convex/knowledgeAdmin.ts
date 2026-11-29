import { v } from "convex/values";
import { internalMutation } from "./_generated/server";

const EMBEDDING_DIMENSIONS = 768;

const chunkInputValidator = v.object({
  documentId: v.string(),
  chunkIndex: v.number(),
  page: v.union(v.number(), v.null()),
  section: v.union(v.string(), v.null()),
  text: v.string(),
  embedding: v.array(v.float64()),
});

export const clearDocumentChunks = internalMutation({
  args: {
    documentId: v.string(),
  },
  returns: v.object({
    deleted: v.number(),
    hasMore: v.boolean(),
  }),
  handler: async (ctx, args) => {
    const batch = await ctx.db
      .query("knowledgeChunks")
      .withIndex("by_documentId", (q) => q.eq("documentId", args.documentId))
      .take(101);

    const toDelete = batch.slice(0, 100);
    for (const row of toDelete) {
      await ctx.db.delete(row._id);
    }

    return {
      deleted: toDelete.length,
      hasMore: batch.length > 100,
    };
  },
});

export const insertChunksBatch = internalMutation({
  args: {
    chunks: v.array(chunkInputValidator),
  },
  returns: v.object({
    inserted: v.number(),
  }),
  handler: async (ctx, args) => {
    for (const chunk of args.chunks) {
      if (chunk.embedding.length !== EMBEDDING_DIMENSIONS) {
        throw new Error(
          `Expected ${EMBEDDING_DIMENSIONS}-dimensional embedding vector`,
        );
      }
      await ctx.db.insert("knowledgeChunks", {
        documentId: chunk.documentId,
        chunkIndex: chunk.chunkIndex,
        page: chunk.page,
        section: chunk.section,
        text: chunk.text,
        embedding: chunk.embedding,
      });
    }

    return {
      inserted: args.chunks.length,
    };
  },
});
