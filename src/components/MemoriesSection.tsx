"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { siteConfig } from "@/data/site";
import { type SiteMemory, useSiteMedia } from "./SiteMediaProvider";

const MOBILE_INITIAL_INDICES = [3, 0, 1, 4, 7];

export function MemoriesSection() {
  const { memories } = useSiteMedia();
  const visibleMemories = memories.filter(
    (item): item is SiteMemory & { url: string } => Boolean(item.url),
  );

  const [lightboxItem, setLightboxItem] = useState<
    (SiteMemory & { url: string }) | null
  >(null);
  const [rotationStep, setRotationStep] = useState(0);

  useEffect(() => {
    if (visibleMemories.length === 0) return;
    const interval = window.setInterval(() => {
      setRotationStep((prev) => (prev + 1) % visibleMemories.length);
    }, 5500);
    return () => window.clearInterval(interval);
  }, [visibleMemories.length]);

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxItem(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxItem]);

  const total = visibleMemories.length;
  const mobileItems =
    total > 0
      ? MOBILE_INITIAL_INDICES.slice(0, Math.min(5, total)).map(
          (baseIdx) => visibleMemories[(baseIdx + rotationStep) % total],
        )
      : [];

  const handleCtaClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById("oc");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="memories"
      className="relative w-full bg-brand-black pt-12 pb-12 md:py-24 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-[3px] w-6 bg-brand-crimson" />
            <span className="eyebrow">{siteConfig.memories.eyebrow}</span>
            <span className="h-[3px] w-6 bg-brand-crimson" />
          </div>
          <h2 className="text-[clamp(1.35rem,4.8vw,2.5rem)] md:text-5xl lg:text-6xl font-black title-gradient tracking-tight leading-[1.05] mb-5 uppercase">
            {siteConfig.memories.heading}
          </h2>
          <p className="text-brand-paper/55 text-sm md:text-base font-normal max-w-2xl mx-auto leading-relaxed">
            {siteConfig.memories.subtitle}
          </p>
        </div>

        <div className="hidden md:grid grid-cols-6 gap-4 auto-rows-[210px]">
          {visibleMemories.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setLightboxItem(item)}
              className={`${
                item.featuredDesktop ? "col-span-2 row-span-2" : "col-span-2"
              } group relative rounded-2xl overflow-hidden border border-brand-acid/15 hover:border-brand-acid/45 shadow-xl cursor-pointer text-left transition-colors duration-300`}
            >
              <Image
                src={item.url}
                alt={item.title}
                fill
                className="object-cover transition-all duration-700 grayscale-0 md:grayscale md:group-hover:grayscale-0 md:group-hover:scale-105"
                sizes="(max-width: 1280px) 33vw, 420px"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 z-10 bg-gradient-to-t from-[#060a07] via-[#060a07]/25 to-transparent opacity-90 md:via-transparent md:opacity-70 md:group-hover:opacity-90 transition-opacity duration-300 pointer-events-none"
              />
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-4 md:p-6 transition-all duration-300 opacity-100 translate-y-0 md:opacity-0 md:translate-y-3 md:group-hover:opacity-100 md:group-hover:translate-y-0">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-brand-acid mb-1">
                  EXHIBIT {String(item.order).padStart(2, "0")}
                </span>
                <h3 className="text-base md:text-lg font-extrabold text-brand-paper mb-1 leading-tight">
                  {item.title}
                </h3>
                <p className="text-brand-paper/75 text-xs md:text-sm font-normal leading-relaxed line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 auto-rows-[160px] md:hidden">
          {mobileItems.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setLightboxItem(item)}
              className={`${
                idx === 0 ? "col-span-2" : "col-span-1"
              } group relative rounded-2xl overflow-hidden border border-brand-acid/15 shadow-xl cursor-pointer text-left`}
            >
              <Image
                src={item.url}
                alt={item.title}
                fill
                className="object-cover transition-opacity duration-700"
                sizes={idx === 0 ? "100vw" : "50vw"}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 z-10 bg-gradient-to-t from-[#060a07]/95 via-[#060a07]/40 to-transparent pointer-events-none"
              />
              <div
                className={`absolute inset-0 z-20 flex flex-col justify-end ${
                  idx === 0 ? "p-4" : "p-2.5"
                }`}
              >
                <h3
                  className={`${
                    idx === 0 ? "text-sm mb-1" : "text-xs mb-0.5"
                  } font-extrabold text-brand-paper leading-tight`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-brand-paper/75 font-normal leading-snug ${
                    idx === 0
                      ? "text-xs line-clamp-2"
                      : "text-[11px] line-clamp-1"
                  }`}
                >
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-14 md:mt-16 text-center flex flex-col items-center">
          <p className="text-lg md:text-xl text-brand-paper font-medium mb-8 max-w-xl">
            {siteConfig.memories.ctaPrompt}
          </p>
          <a
            href={siteConfig.memories.ctaHref}
            onClick={handleCtaClick}
            className="btn-primary cursor-pointer"
          >
            <span>{siteConfig.memories.ctaLabel}</span>
            <svg
              aria-hidden="true"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      {lightboxItem && typeof document !== "undefined"
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={lightboxItem.title}
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#060a07]/95 backdrop-blur-sm p-4"
            >
              <button
                type="button"
                aria-label="Close fullscreen preview backdrop"
                onClick={() => setLightboxItem(null)}
                className="absolute inset-0 cursor-zoom-out"
              />
              <button
                type="button"
                aria-label="Close fullscreen memory"
                onClick={() => setLightboxItem(null)}
                className="absolute top-6 right-6 md:top-10 md:right-10 text-brand-paper/70 hover:text-brand-paper bg-brand-panel/80 hover:bg-brand-emerald/30 border border-brand-acid/25 p-3 rounded-full backdrop-blur-md transition-all cursor-pointer z-50"
              >
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
              <div className="relative z-20 flex flex-col items-center max-w-5xl w-full pointer-events-none">
                <Image
                  src={lightboxItem.url}
                  alt={lightboxItem.title}
                  width={1600}
                  height={1067}
                  className="max-w-full max-h-[82vh] w-auto h-auto object-contain rounded-lg border border-brand-acid/25 shadow-2xl pointer-events-auto"
                />
                <div className="mt-4 text-center">
                  <h3 className="text-lg font-bold text-brand-paper">
                    {lightboxItem.title}
                  </h3>
                  <p className="text-sm text-brand-paper/65 font-normal">
                    {lightboxItem.caption}
                  </p>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
