import { v } from "convex/values";
import { query } from "./_generated/server";

const memoryItemValidator = v.object({
  slug: v.string(),
  order: v.number(),
  title: v.string(),
  caption: v.string(),
  featuredDesktop: v.boolean(),
  url: v.union(v.string(), v.null()),
});

const coordinatorItemValidator = v.object({
  slug: v.string(),
  order: v.number(),
  name: v.string(),
  role: v.string(),
  email: v.union(v.string(), v.null()),
  phone: v.union(v.string(), v.null()),
  instagramUrl: v.string(),
  url: v.union(v.string(), v.null()),
});

export const getSiteMedia = query({
  args: {},
  returns: v.object({
    assets: v.record(v.string(), v.union(v.string(), v.null())),
    memories: v.array(memoryItemValidator),
    coordinators: v.array(coordinatorItemValidator),
  }),
  handler: async (ctx) => {
    const [assetRows, memoryRows, coordinatorRows] = await Promise.all([
      ctx.db.query("siteAssets").withIndex("by_key").take(100),
      ctx.db.query("memories").withIndex("by_order").order("asc").take(50),
      ctx.db.query("coordinators").withIndex("by_order").order("asc").take(50),
    ]);

    const resolvedAssets = await Promise.all(
      assetRows.map(async (row) => {
        const url = row.storageId
          ? await ctx.storage.getUrl(row.storageId)
          : null;
        return [row.key, url] as const;
      }),
    );

    const assets: Record<string, string | null> = {};
    for (const [key, url] of resolvedAssets) {
      assets[key] = url;
    }

    const memories = await Promise.all(
      memoryRows.map(async (row) => ({
        slug: row.slug,
        order: row.order,
        title: row.title,
        caption: row.caption,
        featuredDesktop: row.featuredDesktop,
        url: await ctx.storage.getUrl(row.storageId),
      })),
    );

    const coordinators = await Promise.all(
      coordinatorRows.map(async (row) => ({
        slug: row.slug,
        order: row.order,
        name: row.name,
        role: row.role,
        email: row.email,
        phone: row.phone,
        instagramUrl: row.instagramUrl,
        url: await ctx.storage.getUrl(row.storageId),
      })),
    );

    return {
      assets,
      memories,
      coordinators,
    };
  },
});

export const getAssetByKey = query({
  args: {
    key: v.string(),
  },
  returns: v.union(v.string(), v.null()),
  handler: async (ctx, args) => {
    const row = await ctx.db
      .query("siteAssets")
      .withIndex("by_key", (q) => q.eq("key", args.key))
      .unique();
    if (!row || !row.storageId) {
      return null;
    }
    return await ctx.storage.getUrl(row.storageId);
  },
});
