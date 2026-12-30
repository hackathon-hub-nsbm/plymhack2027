import { api } from "@convex/_generated/api";
import { preloadQuery } from "convex/nextjs";
import { cache } from "react";
import type { CountryCode } from "@/lib/country";

export const loadPreloadedSiteMedia = cache(async (country: CountryCode) => {
  try {
    return await preloadQuery(api.media.getSiteMedia, { country });
  } catch {
    return await preloadQuery(api.media.getSiteMedia, {});
  }
});
