import { v } from "convex/values";
import { internalMutation } from "./_generated/server";
import { assetCategoryValidator } from "./schema";

export const generateUploadUrl = internalMutation({
  args: {},
  returns: v.string(),
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

export const upsertSiteAsset = internalMutation({
  args: {
    key: v.string(),
    category: assetCategoryValidator,
    storageId: v.union(v.id("_storage"), v.null()),
    alt: v.string(),
    contentType: v.union(v.string(), v.null()),
  },
  returns: v.id("siteAssets"),
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("siteAssets")
      .withIndex("by_key", (q) => q.eq("key", args.key))
      .unique();

    if (existing) {
      if (existing.storageId && existing.storageId !== args.storageId) {
        await ctx.storage.delete(existing.storageId);
      }
      await ctx.db.patch(existing._id, {
        category: args.category,
        storageId: args.storageId,
        alt: args.alt,
        contentType: args.contentType,
      });
      return existing._id;
    }

    return await ctx.db.insert("siteAssets", {
      key: args.key,
      category: args.category,
      storageId: args.storageId,
      alt: args.alt,
      contentType: args.contentType,
    });
  },
});

export const upsertMemory = internalMutation({
  args: {
    slug: v.string(),
    order: v.number(),
    title: v.string(),
    caption: v.string(),
    featuredDesktop: v.boolean(),
    storageId: v.id("_storage"),
  },
  returns: v.id("memories"),
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("memories")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();

    if (existing) {
      if (existing.storageId !== args.storageId) {
        await ctx.storage.delete(existing.storageId);
      }
      await ctx.db.patch(existing._id, {
        order: args.order,
        title: args.title,
        caption: args.caption,
        featuredDesktop: args.featuredDesktop,
        storageId: args.storageId,
      });
      return existing._id;
    }

    return await ctx.db.insert("memories", {
      slug: args.slug,
      order: args.order,
      title: args.title,
      caption: args.caption,
      featuredDesktop: args.featuredDesktop,
      storageId: args.storageId,
    });
  },
});

export const upsertCoordinator = internalMutation({
  args: {
    slug: v.string(),
    order: v.number(),
    name: v.string(),
    role: v.string(),
    email: v.union(v.string(), v.null()),
    phone: v.union(v.string(), v.null()),
    instagramUrl: v.string(),
    storageId: v.id("_storage"),
  },
  returns: v.id("coordinators"),
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("coordinators")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();

    if (existing) {
      if (existing.storageId !== args.storageId) {
        await ctx.storage.delete(existing.storageId);
      }
      await ctx.db.patch(existing._id, {
        order: args.order,
        name: args.name,
        role: args.role,
        email: args.email,
        phone: args.phone,
        instagramUrl: args.instagramUrl,
        storageId: args.storageId,
      });
      return existing._id;
    }

    return await ctx.db.insert("coordinators", {
      slug: args.slug,
      order: args.order,
      name: args.name,
      role: args.role,
      email: args.email,
      phone: args.phone,
      instagramUrl: args.instagramUrl,
      storageId: args.storageId,
    });
  },
});

export const pruneRecords = internalMutation({
  args: {
    keepAssetKeys: v.array(v.string()),
    keepMemorySlugs: v.array(v.string()),
    keepCoordinatorSlugs: v.array(v.string()),
  },
  returns: v.object({
    deletedAssets: v.number(),
    deletedMemories: v.number(),
    deletedCoordinators: v.number(),
  }),
  handler: async (ctx, args) => {
    const keepAssets = new Set(args.keepAssetKeys);
    const keepMemories = new Set(args.keepMemorySlugs);
    const keepCoordinators = new Set(args.keepCoordinatorSlugs);

    let deletedAssets = 0;
    for await (const row of ctx.db.query("siteAssets").withIndex("by_key")) {
      if (!keepAssets.has(row.key)) {
        if (row.storageId) {
          await ctx.storage.delete(row.storageId);
        }
        await ctx.db.delete(row._id);
        deletedAssets += 1;
      }
    }

    let deletedMemories = 0;
    for await (const row of ctx.db.query("memories").withIndex("by_slug")) {
      if (!keepMemories.has(row.slug)) {
        await ctx.storage.delete(row.storageId);
        await ctx.db.delete(row._id);
        deletedMemories += 1;
      }
    }

    let deletedCoordinators = 0;
    for await (const row of ctx.db.query("coordinators").withIndex("by_slug")) {
      if (!keepCoordinators.has(row.slug)) {
        await ctx.storage.delete(row.storageId);
        await ctx.db.delete(row._id);
        deletedCoordinators += 1;
      }
    }

    return {
      deletedAssets,
      deletedMemories,
      deletedCoordinators,
    };
  },
});
