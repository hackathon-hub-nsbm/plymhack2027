"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";

export function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setHidden(true);
    }, 350);

    const unmountTimer = window.setTimeout(() => {
      setMounted(false);
    }, 900);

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
      <div className="preloader__logo-wrap">
        <Image
          src={siteConfig.logo}
          alt={siteConfig.logoAlt}
          width={260}
          height={132}
          priority
          className="preloader__logo"
        />
        <Image
          src={siteConfig.logo}
          alt=""
          width={260}
          height={132}
          priority
          className="preloader__sheen"
        />
      </div>
    </div>
  );
}
