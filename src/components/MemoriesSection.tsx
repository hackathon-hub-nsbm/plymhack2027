"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useSiteConfig } from "./SiteConfigProvider";
import { type SiteMemory, useSiteMedia } from "./SiteMediaProvider";

const MOBILE_INITIAL_INDICES = [3, 0, 1, 4, 7];

export function MemoriesSection() {
  const siteConfig = useSiteConfig();
  const isComic = siteConfig.themeMode === "comic";
  const { memories } = useSiteMedia();
  const visibleMemories = memories.filter(
    (item): item is SiteMemory & { url: string } => Boolean(item.url),
  );

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [rotationStep, setRotationStep] = useState(0);

  const total = visibleMemories.length;
  const lightboxItem =
    lightboxIndex !== null && total > 0
      ? (visibleMemories[lightboxIndex % total] ?? null)
      : null;

  const stepLightbox = useCallback(
    (delta: -1 | 1) => {
      if (total === 0) return;
      setLightboxIndex((prev) => {
        if (prev === null) return null;
        return (prev + delta + total) % total;
      });
    },
    [total],
  );

  useEffect(() => {
    if (total === 0) return;
    const interval = window.setInterval(() => {
      setRotationStep((prev) => (prev + 1) % total);
    }, 5500);
    return () => window.clearInterval(interval);
  }, [total]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowLeft") {
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        stepLightbox(1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, stepLightbox]);

  const mobileEntries =
    total > 0
      ? MOBILE_INITIAL_INDICES.slice(0, Math.min(5, total)).map((baseIdx) => {
          const itemIndex = (baseIdx + rotationStep) % total;
          return { item: visibleMemories[itemIndex], itemIndex };
        })
      : [];

  const handleCtaClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const targetId = siteConfig.memories.ctaHref.replace(/^#/, "");
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="memories"
      className="relative w-full bg-brand-black pt-14 pb-20 md:pt-24 md:pb-32 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12 md:mb-14">
          <div className="space-y-3">
            {isComic ? (
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-brand-acid/85">
                {siteConfig.memories.eyebrow}
              </p>
            ) : null}
            <h2 className="text-[clamp(1.6rem,4.8vw,2.75rem)] md:text-5xl font-black title-gradient tracking-[-0.03em] leading-[1.06]">
              {siteConfig.memories.heading}
            </h2>
          </div>
          <p className="text-brand-paper/65 text-sm md:text-base font-normal max-w-[46ch] leading-relaxed">
            {siteConfig.memories.subtitle}
          </p>
        </div>

        {total === 0 ? (
          <div className="rounded-2xl border border-brand-acid/15 bg-brand-panel/50 px-6 py-16 text-center">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-brand-acid/80 mb-2">
              Photo archive updating
            </p>
            <p className="text-sm md:text-base text-brand-paper/65 max-w-[48ch] mx-auto leading-relaxed">
              Photos from previous PlymHack sprints will appear here once media
              sync completes.
            </p>
          </div>
        ) : (
          <>
            <div className="hidden md:grid grid-cols-6 gap-4 auto-rows-[210px]">
              {visibleMemories.map((item, idx) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`${
                    item.featuredDesktop
                      ? "col-span-2 row-span-2"
                      : "col-span-2"
                  } group relative rounded-2xl overflow-hidden border border-brand-acid/15 hover:border-brand-acid/45 shadow-[var(--shadow-soft)] cursor-pointer text-left transition-all duration-300 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-acid`}
                >
                  <Image
                    src={item.url}
                    alt={item.title}
                    fill
                    className={`object-cover ${
                      item.featuredDesktop ? "object-[50%_26%]" : ""
                    } transition-all duration-700 grayscale-0 md:grayscale md:group-hover:grayscale-0 md:group-hover:scale-105`}
                    sizes="(max-width: 1280px) 33vw, 420px"
                  />
                  <div
                    aria-hidden="true"
                    className="memory-card-scrim absolute inset-0 z-10 bg-gradient-to-t from-brand-black via-brand-black/25 to-transparent opacity-90 md:via-transparent md:opacity-70 md:group-hover:opacity-90 transition-opacity duration-300 pointer-events-none"
                  />
                  <div className="memory-card-caption absolute inset-0 z-20 flex flex-col justify-end p-4 md:p-6 transition-all duration-300 opacity-100 translate-y-0 md:opacity-0 md:translate-y-3 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-visible:opacity-100 md:group-focus-visible:translate-y-0">
                    <h3 className="text-base md:text-lg font-extrabold text-brand-paper mb-1 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-brand-paper/78 text-xs md:text-sm font-normal leading-relaxed line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 auto-rows-[160px] md:hidden">
              {mobileEntries.map(({ item, itemIndex }, idx) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setLightboxIndex(itemIndex)}
                  className={`${
                    idx === 0 ? "col-span-2" : "col-span-1"
                  } group relative rounded-2xl overflow-hidden border border-brand-acid/15 shadow-[var(--shadow-soft)] cursor-pointer text-left active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-acid`}
                >
                  <Image
                    src={item.url}
                    alt={item.title}
                    fill
                    className={`object-cover ${
                      item.featuredDesktop ? "object-[50%_26%]" : ""
                    } transition-opacity duration-700`}
                    sizes={idx === 0 ? "100vw" : "50vw"}
                  />
                  <div
                    aria-hidden="true"
                    className="memory-card-scrim absolute inset-0 z-10 bg-gradient-to-t from-brand-black/95 via-brand-black/40 to-transparent pointer-events-none"
                  />
                  <div
                    className={`memory-card-caption absolute inset-0 z-20 flex flex-col justify-end ${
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
                      className={`text-brand-paper/78 font-normal leading-snug ${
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
          </>
        )}

        <div className="mt-14 md:mt-16 text-center flex flex-col items-center">
          <p className="text-lg md:text-xl text-brand-paper font-medium mb-7 max-w-xl">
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
              strokeWidth="1.75"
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
              data-country={siteConfig.country}
              data-theme-mode={siteConfig.themeMode}
              className="memory-lightbox fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-brand-black/95 backdrop-blur-sm p-4"
            >
              <button
                type="button"
                aria-label="Close fullscreen preview backdrop"
                onClick={() => setLightboxIndex(null)}
                className="absolute inset-0 cursor-zoom-out"
              />
              <button
                type="button"
                aria-label="Close fullscreen memory"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 md:top-10 md:right-10 text-brand-paper/80 hover:text-brand-paper bg-brand-panel/85 hover:bg-brand-emerald/30 border border-brand-acid/25 p-3 rounded-full backdrop-blur-md transition-all active:scale-95 cursor-pointer z-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-acid"
              >
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              {total > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Previous memory"
                    onClick={() => stepLightbox(-1)}
                    className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-brand-paper/80 hover:text-brand-paper bg-brand-panel/85 hover:bg-brand-emerald/30 border border-brand-acid/25 p-3 rounded-full backdrop-blur-md transition-all active:scale-95 cursor-pointer z-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-acid"
                  >
                    <svg
                      aria-hidden="true"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    aria-label="Next memory"
                    onClick={() => stepLightbox(1)}
                    className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-brand-paper/80 hover:text-brand-paper bg-brand-panel/85 hover:bg-brand-emerald/30 border border-brand-acid/25 p-3 rounded-full backdrop-blur-md transition-all active:scale-95 cursor-pointer z-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-acid"
                  >
                    <svg
                      aria-hidden="true"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              ) : null}

              <div className="relative z-20 flex flex-col items-center max-w-5xl w-full pointer-events-none px-10">
                <Image
                  src={lightboxItem.url}
                  alt={lightboxItem.title}
                  width={1600}
                  height={1067}
                  className="max-w-full max-h-[80dvh] w-auto h-auto object-contain rounded-xl border border-brand-acid/25 shadow-[var(--shadow-elevated)] pointer-events-auto"
                />
                <div className="mt-4 text-center">
                  <p className="font-mono tabular-nums text-[11px] uppercase tracking-[0.18em] text-brand-acid/80 mb-1">
                    {(lightboxIndex ?? 0) + 1} / {total}
                  </p>
                  <h3 className="text-lg font-bold text-brand-paper">
                    {lightboxItem.title}
                  </h3>
                  <p className="text-sm text-brand-paper/68 font-normal max-w-[54ch]">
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
