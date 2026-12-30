import { type SiteConfig, siteConfig } from "@/data/site";

export const egSiteConfig: SiteConfig = {
  ...siteConfig,
  country: "eg",
  countryName: "Egypt",
  basePath: "/eg",
  themeMode: "university",
  showContact: false,
};
