import { type SiteConfig, siteConfig } from "@/data/site";

export const ukSiteConfig: SiteConfig = {
  ...siteConfig,
  country: "uk",
  countryName: "United Kingdom",
  basePath: "/uk",
  themeMode: "university",
  showContact: false,
};
