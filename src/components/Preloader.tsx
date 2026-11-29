"use client";

import { useEffect, useState } from "react";
import { LatticeMark } from "./LatticeMark";

export function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const fadeDelay = reducedMotion ? 260 : 1250;
    const unmountDelay = reducedMotion ? 700 : 1750;

    const fadeTimer = window.setTimeout(() => {
      setHidden(true);
    }, fadeDelay);

    const unmountTimer = window.setTimeout(() => {
      setMounted(false);
    }, unmountDelay);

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
      <div className="preloader__mark-wrap">
        <LatticeMark animated className="w-[104px] sm:w-[132px] h-auto" />
      </div>
    </div>
  );
}
