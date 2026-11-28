import { api } from "@convex/_generated/api";
import { fetchQuery, preloadQuery } from "convex/nextjs";
import { cacheLife } from "next/cache";

export async function loadPreloadedSiteMedia() {
  "use cache";
  cacheLife("minutes");
  return await preloadQuery(api.media.getSiteMedia, {});
}

export async function loadBrandMetadataAssets() {
  "use cache";
  cacheLife("minutes");
  const media = await fetchQuery(api.media.getSiteMedia, {});
  return {
    favicon: media.assets["brand.favicon"] ?? null,
    eventLogo: media.assets["brand.eventLogo"] ?? null,
  };
}
