"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import { useSiteMedia } from "./SiteMediaProvider";

export function Preloader() {
  const { assets } = useSiteMedia();
  const logoUrl = assets[siteConfig.logoAssetKey];
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setHidden(true);
    }, 320);

    const unmountTimer = window.setTimeout(() => {
      setMounted(false);
    }, 850);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      className={`preloader ${hidden ? "preloader--hidden" : ""}`}
    >
      <div className="preloader__logo-wrap flex flex-col items-center">
        {logoUrl ? (
          <>
            <Image
              src={logoUrl}
              alt={siteConfig.logoAlt}
              width={280}
              height={88}
              priority
              className="preloader__logo"
            />
            <Image
              src={logoUrl}
              alt=""
              width={280}
              height={88}
              priority
              className="preloader__sheen"
            />
          </>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <span className="h-1 w-24 bg-brand-crimson" />
            <span className="font-display text-2xl font-black tracking-wider text-brand-paper">
              PLYM<span className="text-brand-acid">HACK</span>
            </span>
            <span className="h-1 w-24 bg-brand-crimson" />
          </div>
        )}
      </div>
    </div>
  );
}
