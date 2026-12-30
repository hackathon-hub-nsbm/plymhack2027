import { v } from "convex/values";
import { query } from "./_generated/server";
import { countryCodeValidator } from "./schema";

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
  args: {
    country: v.optional(countryCodeValidator),
  },
  returns: v.object({
    assets: v.record(v.string(), v.union(v.string(), v.null())),
    memories: v.array(memoryItemValidator),
    coordinators: v.array(coordinatorItemValidator),
  }),
  handler: async (ctx, args) => {
    const targetCountry = args.country ?? "lk";

    const [assetRows, memoryRows, coordinatorRows] = await Promise.all([
      ctx.db.query("siteAssets").withIndex("by_key").take(200),
      ctx.db.query("memories").withIndex("by_order").order("asc").take(100),
      ctx.db.query("coordinators").withIndex("by_order").order("asc").take(100),
    ]);

    const selectedAssetRows = new Map<string, (typeof assetRows)[number]>();
    for (const row of assetRows) {
      if (row.country === undefined || row.country === "global") {
        selectedAssetRows.set(row.key, row);
      }
    }
    for (const row of assetRows) {
      if (row.country === targetCountry) {
        selectedAssetRows.set(row.key, row);
      }
    }

    const resolvedAssets = await Promise.all(
      Array.from(selectedAssetRows.values()).map(async (row) => {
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

    const countryMemories = memoryRows.filter(
      (row) => row.country === targetCountry,
    );
    const activeMemories =
      countryMemories.length > 0
        ? countryMemories
        : memoryRows.filter(
            (row) => row.country === undefined || row.country === "global",
          );

    const memories = await Promise.all(
      activeMemories.slice(0, 50).map(async (row) => ({
        slug: row.slug,
        order: row.order,
        title: row.title,
        caption: row.caption,
        featuredDesktop: row.featuredDesktop,
        url: await ctx.storage.getUrl(row.storageId),
      })),
    );

    const countryCoordinators = coordinatorRows.filter(
      (row) => row.country === targetCountry,
    );
    const activeCoordinators =
      countryCoordinators.length > 0
        ? countryCoordinators
        : coordinatorRows.filter(
            (row) => row.country === undefined || row.country === "global",
          );

    const coordinators = await Promise.all(
      activeCoordinators.slice(0, 50).map(async (row) => ({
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
      .first();
    if (!row?.storageId) {
      return null;
    }
    return await ctx.storage.getUrl(row.storageId);
  },
});
