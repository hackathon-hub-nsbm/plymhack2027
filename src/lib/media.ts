import { api } from "@convex/_generated/api";
import { preloadedQueryResult, preloadQuery } from "convex/nextjs";
import { cache } from "react";

export const loadPreloadedSiteMedia = cache(async () => {
  return await preloadQuery(api.media.getSiteMedia, {});
});

export async function loadBrandMetadataAssets() {
  const preloaded = await loadPreloadedSiteMedia();
  const media = preloadedQueryResult(preloaded);
  return {
    favicon: media.assets["brand.favicon"] ?? null,
    eventLogo: media.assets["brand.eventLogo"] ?? null,
  };
}
