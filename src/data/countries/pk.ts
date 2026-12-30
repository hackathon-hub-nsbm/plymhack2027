import { type SiteConfig, siteConfig } from "@/data/site";

export const pkSiteConfig: SiteConfig = {
  ...siteConfig,
  country: "pk",
  countryName: "Pakistan",
  basePath: "/pk",
  themeMode: "university",
  showContact: false,
};
