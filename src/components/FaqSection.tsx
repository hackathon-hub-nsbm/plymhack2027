"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSiteConfig } from "./SiteConfigProvider";
import { useSiteMedia } from "./SiteMediaProvider";
import { CountryFaqSidePanel } from "./themes/CountrySlots";

function RiddlerCipherTarget({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative flex items-center justify-center comic-float animate-[float_6s_ease-in-out_infinite] ${
        compact ? "size-56 mx-auto" : "size-[360px] xl:size-[420px]"
      }`}
    >
      <div
        className="absolute inset-0 rounded-full blur-[70px] opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 154, 72, 0.55) 0%, rgba(137, 217, 87, 0.16) 55%, transparent 75%)",
        }}
      />
      <div className="relative size-full rounded-full border border-brand-acid/25 flex items-center justify-center bg-brand-panel/40 backdrop-blur-sm">
        <div className="size-[78%] rounded-full border border-dashed border-brand-emerald/45 flex items-center justify-center">
          <div className="size-[64%] rounded-full border border-brand-acid/35 bg-brand-black/80 flex items-center justify-center shadow-[0_0_40px_rgba(137,217,87,0.2)]">
            <span
              className="font-display font-black leading-none select-none"
              style={{
                fontSize: compact ? "5.25rem" : "8.5rem",
                background:
                  "linear-gradient(180deg, #89d957 0%, #229a48 65%, #132618 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 0 22px rgba(137, 217, 87, 0.35))",
              }}
            >
              ?
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FaqSection() {
  const siteConfig = useSiteConfig();
  const isComic = siteConfig.themeMode === "comic";
  const { assets } = useSiteMedia();
  const characterUrl = isComic
    ? assets[siteConfig.faq.characterAssetKey]
    : null;

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [curveOffsets, setCurveOffsets] = useState<number[]>(() =>
    siteConfig.faq.items.map((item) => item.curveY),
  );

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const targetRef = useRef<HTMLDivElement | null>(null);

  const recalcCurves = useCallback(() => {
    const targetEl = targetRef.current;
    if (!targetEl) return;
    const targetRect = targetEl.getBoundingClientRect();
    if (targetRect.height === 0) return;
    const targetY = targetRect.top + targetRect.height * 0.48;

    const nextOffsets = siteConfig.faq.items.map((item, idx) => {
      const cardEl = cardRefs.current[idx];
      if (!cardEl) return item.curveY;
      const cardRect = cardEl.getBoundingClientRect();
      if (cardRect.height === 0) return item.curveY;
      const startY = cardRect.top + 38;
      const delta = targetY - startY;
      return Number.isFinite(delta) ? Math.round(delta) : item.curveY;
    });

    setCurveOffsets(nextOffsets);
  }, [siteConfig.faq.items]);

  useEffect(() => {
    if (!isComic) return;
    recalcCurves();
    const timer = window.setTimeout(recalcCurves, 320);
    window.addEventListener("resize", recalcCurves);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", recalcCurves);
    };
  }, [isComic, recalcCurves]);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
    if (isComic) {
      window.requestAnimationFrame(() => {
        recalcCurves();
        window.setTimeout(recalcCurves, 320);
      });
    }
  };

  return (
    <section
      id="faq"
      className="relative w-full bg-brand-black pt-14 pb-20 md:pt-24 md:pb-32 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="text-left mb-10 md:mb-14 space-y-3">
          {isComic ? (
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-brand-acid/85">
              {siteConfig.faq.eyebrow}
            </p>
          ) : null}
          <h2 className="text-[clamp(1.6rem,4.8vw,2.75rem)] md:text-5xl font-black title-gradient tracking-[-0.03em] leading-[1.06]">
            {siteConfig.faq.heading}
          </h2>
        </div>

        <div className="hidden lg:grid grid-cols-12 gap-12 items-start min-h-[500px]">
          <div
            className={`${isComic ? "col-span-6" : "col-span-7"} flex flex-col gap-3.5 relative z-20 py-4`}
          >
            {siteConfig.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const deltaY = curveOffsets[idx] ?? item.curveY;
              const pathD = `M0,0 C200,0 200,${deltaY} 400,${deltaY}`;

              return (
                <div
                  key={item.question}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="relative"
                >
                  {isComic ? (
                    <div
                      aria-hidden="true"
                      className="hidden lg:block absolute top-[38px] left-[98%] w-[400px] pointer-events-none z-0"
                    >
                      <svg
                        aria-hidden="true"
                        width="400"
                        height="2"
                        className="overflow-visible absolute top-0 left-0"
                      >
                        <path
                          d={pathD}
                          fill="none"
                          stroke="var(--faq-curve-muted)"
                          strokeWidth="1.5"
                        />
                        <path
                          d={pathD}
                          fill="none"
                          stroke="var(--faq-curve-active)"
                          strokeWidth="2.5"
                          strokeDasharray="1000"
                          strokeDashoffset={isOpen ? 0 : 1000}
                          style={{
                            filter: "var(--faq-curve-glow)",
                            transition: "stroke-dashoffset 0.7s ease-out",
                          }}
                        />
                      </svg>
                    </div>
                  ) : null}

                  <div
                    className={`faq-item-card relative overflow-hidden rounded-2xl border transition-all duration-300 backdrop-blur-md z-10 ${
                      isOpen
                        ? "faq-item-card--open bg-brand-panel/90 border-brand-acid/45 shadow-[inset_0_1px_0_rgba(238,242,232,0.1),0_0_30px_rgba(34,154,72,0.18)]"
                        : "bg-brand-paper/[0.02] border-brand-acid/14 hover:bg-brand-panel/55 hover:border-brand-acid/25"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleIndex(idx)}
                      className="w-full p-6 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-acid rounded-2xl"
                    >
                      <span className="block font-semibold text-base text-brand-paper tracking-[-0.01em] leading-snug">
                        {item.question}
                      </span>

                      <span
                        className={`faq-chevron w-9 h-9 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? "faq-chevron--open bg-brand-acid text-brand-black rotate-180 shadow-[0_0_15px_rgba(137,217,87,0.5)]"
                            : "bg-brand-paper/5 text-brand-paper/60"
                        }`}
                      >
                        <svg
                          aria-hidden="true"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 pb-6">
                          <div className="border-t border-brand-acid/15 pt-4 text-sm text-brand-paper/70 font-normal leading-[1.68] max-w-[60ch]">
                            {item.answer}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className={`${
              isComic
                ? "col-span-6 relative flex justify-center items-center h-full z-30 pointer-events-none pt-14"
                : "col-span-5 sticky top-28 z-20 py-4"
            }`}
          >
            {isComic ? (
              <div ref={targetRef} className="w-full flex justify-center">
                {characterUrl ? (
                  <Image
                    src={characterUrl}
                    alt="PlymHack FAQ artwork"
                    width={600}
                    height={720}
                    className="max-w-[580px] w-full h-auto drop-shadow-[0_0_50px_rgba(137,217,87,0.2)] comic-float animate-[float_6s_ease-in-out_infinite]"
                  />
                ) : (
                  <RiddlerCipherTarget />
                )}
              </div>
            ) : (
              <CountryFaqSidePanel
                country={siteConfig.country}
                card={siteConfig.faq.campusCard}
              />
            )}
          </div>
        </div>

        <div className="lg:hidden flex flex-col gap-10 relative z-20">
          {isComic ? (
            <div className="pointer-events-none">
              {characterUrl ? (
                <div className="max-w-[300px] mx-auto">
                  <Image
                    src={characterUrl}
                    alt="PlymHack FAQ artwork"
                    width={300}
                    height={360}
                    className="w-full h-auto drop-shadow-[0_0_20px_rgba(137,217,87,0.18)] comic-float animate-[float_6s_ease-in-out_infinite]"
                  />
                </div>
              ) : (
                <RiddlerCipherTarget compact />
              )}
            </div>
          ) : null}

          <div className="flex flex-col gap-3 w-full">
            {siteConfig.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={`mobile-${item.question}`}
                  className={`faq-item-card rounded-2xl border transition-all duration-300 backdrop-blur-md ${
                    isOpen
                      ? "faq-item-card--open bg-brand-panel/85 border-brand-acid/40"
                      : "bg-brand-paper/[0.02] border-brand-acid/14"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleIndex(idx)}
                    className="w-full p-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-acid rounded-2xl"
                  >
                    <span className="block font-semibold text-sm sm:text-base text-brand-paper leading-snug">
                      {item.question}
                    </span>

                    <span
                      className={`faq-chevron w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? "faq-chevron--open bg-brand-acid text-brand-black rotate-180 shadow-[0_0_15px_rgba(137,217,87,0.5)]"
                          : "bg-brand-paper/5 text-brand-paper/60"
                      }`}
                    >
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
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5">
                        <div className="border-t border-brand-acid/15 pt-4 text-sm text-brand-paper/70 font-normal leading-[1.68]">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {!isComic && siteConfig.faq.campusCard ? (
            <CountryFaqSidePanel
              country={siteConfig.country}
              card={siteConfig.faq.campusCard}
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
