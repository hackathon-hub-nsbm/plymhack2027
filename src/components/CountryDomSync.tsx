"use client";

import { useEffect } from "react";
import type { ThemeMode } from "@/data/site";
import type { CountryCode } from "@/lib/country";

export function CountryDomSync({
  country,
  themeMode,
}: {
  country: CountryCode;
  themeMode: ThemeMode;
}) {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    html.dataset.country = country;
    html.dataset.themeMode = themeMode;
    body.dataset.country = country;
    body.dataset.themeMode = themeMode;
    return () => {
      delete html.dataset.country;
      delete html.dataset.themeMode;
      delete body.dataset.country;
      delete body.dataset.themeMode;
    };
  }, [country, themeMode]);

  return null;
}
