import { type SiteConfig, siteConfig } from "@/data/site";

export const mySiteConfig: SiteConfig = {
  ...siteConfig,
  country: "my",
  countryName: "Malaysia",
  basePath: "/my",
  themeMode: "university",
  showContact: false,
};
