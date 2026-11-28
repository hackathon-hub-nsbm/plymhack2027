import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export const assetCategoryValidator = v.union(
  v.literal("brand"),
  v.literal("hero"),
  v.literal("about"),
  v.literal("criteria"),
  v.literal("timeline"),
  v.literal("rewards"),
  v.literal("partners"),
  v.literal("faq"),
  v.literal("footer"),
);

export default defineSchema({
  siteAssets: defineTable({
    key: v.string(),
    category: assetCategoryValidator,
    storageId: v.union(v.id("_storage"), v.null()),
    alt: v.string(),
    contentType: v.union(v.string(), v.null()),
  })
    .index("by_key", ["key"])
    .index("by_category", ["category"]),

  memories: defineTable({
    slug: v.string(),
    order: v.number(),
    title: v.string(),
    caption: v.string(),
    featuredDesktop: v.boolean(),
    storageId: v.id("_storage"),
  })
    .index("by_slug", ["slug"])
    .index("by_order", ["order"]),

  coordinators: defineTable({
    slug: v.string(),
    order: v.number(),
    name: v.string(),
    role: v.string(),
    email: v.union(v.string(), v.null()),
    phone: v.union(v.string(), v.null()),
    instagramUrl: v.string(),
    storageId: v.id("_storage"),
  })
    .index("by_slug", ["slug"])
    .index("by_order", ["order"]),
});
