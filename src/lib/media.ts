import { api } from "@convex/_generated/api";
import { preloadQuery } from "convex/nextjs";
import { cache } from "react";

export const loadPreloadedSiteMedia = cache(async () => {
  return await preloadQuery(api.media.getSiteMedia, {});
});
