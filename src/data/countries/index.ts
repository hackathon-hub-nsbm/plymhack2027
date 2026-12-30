import type { SiteConfig } from "@/data/site";
import type { CountryCode } from "@/lib/country";
import { egSiteConfig } from "./eg";
import { lkSiteConfig } from "./lk";
import { mySiteConfig } from "./my";
import { pkSiteConfig } from "./pk";
import { ukSiteConfig } from "./uk";

const COUNTRY_CONFIGS: Record<CountryCode, SiteConfig> = {
  uk: ukSiteConfig,
  lk: lkSiteConfig,
  eg: egSiteConfig,
  my: mySiteConfig,
  pk: pkSiteConfig,
};

export function getSiteConfig(country: CountryCode): SiteConfig {
  return COUNTRY_CONFIGS[country];
}
