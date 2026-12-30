import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export const countryCodeValidator = v.union(
  v.literal("uk"),
  v.literal("lk"),
  v.literal("eg"),
  v.literal("my"),
  v.literal("pk"),
);

export const mediaScopeValidator = v.union(
  v.literal("global"),
  countryCodeValidator,
);

export const assetCategoryValidator = v.union(
  v.literal("brand"),
  v.literal("hero"),
  v.literal("about"),
  v.literal("criteria"),
  v.literal("registration"),
  v.literal("timeline"),
  v.literal("rewards"),
  v.literal("oc"),
  v.literal("partners"),
  v.literal("faq"),
  v.literal("footer"),
);

export const teamMemberValidator = v.object({
  role: v.union(v.literal("leader"), v.literal("member")),
  name: v.string(),
  email: v.string(),
  whatsapp: v.string(),
});

export default defineSchema({
  siteAssets: defineTable({
    key: v.string(),
    category: assetCategoryValidator,
    storageId: v.union(v.id("_storage"), v.null()),
    alt: v.string(),
    contentType: v.union(v.string(), v.null()),
    country: v.optional(mediaScopeValidator),
  })
    .index("by_key", ["key"])
    .index("by_category", ["category"])
    .index("by_country_and_key", ["country", "key"]),

  memories: defineTable({
    slug: v.string(),
    order: v.number(),
    title: v.string(),
    caption: v.string(),
    featuredDesktop: v.boolean(),
    storageId: v.id("_storage"),
    country: v.optional(mediaScopeValidator),
  })
    .index("by_slug", ["slug"])
    .index("by_order", ["order"])
    .index("by_country_and_order", ["country", "order"]),

  coordinators: defineTable({
    slug: v.string(),
    order: v.number(),
    name: v.string(),
    role: v.string(),
    email: v.union(v.string(), v.null()),
    phone: v.union(v.string(), v.null()),
    instagramUrl: v.string(),
    storageId: v.id("_storage"),
    country: v.optional(mediaScopeValidator),
  })
    .index("by_slug", ["slug"])
    .index("by_order", ["order"])
    .index("by_country_and_order", ["country", "order"]),

  knowledgeChunks: defineTable({
    documentId: v.string(),
    chunkIndex: v.number(),
    page: v.union(v.number(), v.null()),
    section: v.union(v.string(), v.null()),
    text: v.string(),
    embedding: v.array(v.float64()),
    country: v.optional(mediaScopeValidator),
  })
    .index("by_documentId", ["documentId"])
    .vectorIndex("by_embedding", {
      vectorField: "embedding",
      dimensions: 768,
      filterFields: ["documentId", "country"],
    }),

  teams: defineTable({
    teamCode: v.string(),
    teamName: v.string(),
    teamNameLower: v.string(),
    university: v.string(),
    country: v.optional(countryCodeValidator),
    leaderEmail: v.string(),
    members: v.array(teamMemberValidator),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_teamCode", ["teamCode"])
    .index("by_leaderEmail", ["leaderEmail"])
    .index("by_teamNameLower", ["teamNameLower"])
    .index("by_country", ["country"]),

  emailVerifications: defineTable({
    email: v.string(),
    codeHash: v.string(),
    expiresAt: v.number(),
    attempts: v.number(),
    grantTokenHash: v.union(v.string(), v.null()),
    grantExpiresAt: v.union(v.number(), v.null()),
    createdAt: v.number(),
  })
    .index("by_email", ["email"])
    .index("by_grantTokenHash", ["grantTokenHash"])
    .index("by_expiresAt", ["expiresAt"]),

  teamSessions: defineTable({
    teamId: v.id("teams"),
    tokenHash: v.string(),
    createdAt: v.number(),
    expiresAt: v.number(),
  })
    .index("by_tokenHash", ["tokenHash"])
    .index("by_teamId", ["teamId"])
    .index("by_expiresAt", ["expiresAt"]),
});
