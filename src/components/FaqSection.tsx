"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";
import { useSiteMedia } from "./SiteMediaProvider";

function RiddlerCipherTarget({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative flex items-center justify-center animate-[float_6s_ease-in-out_infinite] ${
        compact ? "size-56 mx-auto" : "size-[360px] xl:size-[420px]"
      }`}
    >
      <div
        className="absolute inset-0 rounded-full blur-[70px] opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 154, 72, 0.55) 0%, rgba(200, 30, 36, 0.16) 55%, transparent 75%)",
        }}
      />
      <div className="relative size-full rounded-full border border-brand-acid/25 flex items-center justify-center bg-brand-panel/40 backdrop-blur-sm">
        <div className="size-[78%] rounded-full border border-dashed border-brand-emerald/45 flex items-center justify-center">
          <div className="size-[64%] rounded-full border border-brand-crimson/45 bg-brand-black/80 flex items-center justify-center shadow-[0_0_40px_rgba(143,227,82,0.2)]">
            <span
              className="font-display font-black leading-none select-none"
              style={{
                fontSize: compact ? "5.25rem" : "8.5rem",
                background:
                  "linear-gradient(180deg, #8fe352 0%, #229a48 65%, #c81e24 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 0 22px rgba(143, 227, 82, 0.35))",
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
  const { assets } = useSiteMedia();
  const characterUrl = assets[siteConfig.faq.characterAssetKey];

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
      const startY = cardRect.top + 45;
      const delta = targetY - startY;
      return Number.isFinite(delta) ? Math.round(delta) : item.curveY;
    });

    setCurveOffsets(nextOffsets);
  }, []);

  useEffect(() => {
    recalcCurves();
    const timer = window.setTimeout(recalcCurves, 320);
    window.addEventListener("resize", recalcCurves);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", recalcCurves);
    };
  }, [recalcCurves]);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
    window.requestAnimationFrame(() => {
      recalcCurves();
      window.setTimeout(recalcCurves, 260);
    });
  };

  return (
    <section
      id="faq"
      className="relative w-full bg-brand-black pt-12 pb-14 md:py-24 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-[3px] w-6 bg-brand-crimson" />
            <span className="eyebrow">{siteConfig.faq.eyebrow}</span>
            <span className="h-[3px] w-6 bg-brand-crimson" />
          </div>
          <h2 className="text-[clamp(1.35rem,5vw,2.5rem)] md:text-5xl xl:text-6xl font-black title-gradient tracking-tight uppercase">
            {siteConfig.faq.heading}
          </h2>
        </div>

        <div className="hidden lg:grid grid-cols-12 gap-12 items-start min-h-[500px]">
          <div className="col-span-6 flex flex-col gap-4 relative z-20 py-8">
            {siteConfig.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const deltaY = curveOffsets[idx] ?? item.curveY;
              const pathD = `M0,0 C200,0 200,${deltaY} 400,${deltaY}`;

              return (
                <div
                  key={item.number}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="relative"
                >
                  <div
                    aria-hidden="true"
                    className="hidden lg:block absolute top-[45px] left-[98%] w-[400px] pointer-events-none z-0"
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
                        stroke="rgba(143,227,82,0.12)"
                        strokeWidth="1.5"
                      />
                      <path
                        d={pathD}
                        fill="none"
                        stroke="#8FE352"
                        strokeWidth="2.5"
                        strokeDasharray="1000"
                        strokeDashoffset={isOpen ? 0 : 1000}
                        style={{
                          filter: "drop-shadow(0 0 8px rgba(143,227,82,0.85))",
                          transition: "stroke-dashoffset 0.7s ease-out",
                        }}
                      />
                    </svg>
                  </div>

                  <div
                    className={`relative overflow-hidden rounded-2xl border transition-all duration-500 backdrop-blur-md z-10 ${
                      isOpen
                        ? "bg-brand-panel/90 border-brand-acid/45 shadow-[0_0_30px_rgba(34,154,72,0.2)]"
                        : "bg-brand-paper/[0.02] border-brand-acid/12 hover:bg-brand-panel/55"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleIndex(idx)}
                      className="w-full p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div>
                        <span
                          className={`block font-mono text-[11px] tracking-[0.2em] uppercase mb-1.5 ${
                            isOpen ? "text-brand-acid" : "text-brand-paper/40"
                          }`}
                        >
                          {item.number} {item.category}
                        </span>
                        <span className="block font-bold text-sm md:text-base text-brand-paper tracking-tight uppercase leading-snug">
                          {item.question}
                        </span>
                      </div>

                      <span
                        className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? "bg-brand-acid text-brand-black rotate-180 shadow-[0_0_15px_rgba(143,227,82,0.55)]"
                            : "bg-brand-paper/5 text-brand-paper/55"
                        }`}
                      >
                        <svg
                          aria-hidden="true"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </span>
                    </button>

                    {isOpen ? (
                      <div className="px-6 pb-6">
                        <div className="border-t border-brand-acid/15 pt-4 text-sm text-brand-paper/65 font-normal leading-relaxed">
                          {item.answer}
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="col-span-6 relative flex justify-center items-center h-full z-30 pointer-events-none pt-14">
            <div ref={targetRef} className="w-full flex justify-center">
              {characterUrl ? (
                <Image
                  src={characterUrl}
                  alt="PlymHack FAQ Artwork"
                  width={600}
                  height={720}
                  className="max-w-[580px] w-full h-auto drop-shadow-[0_0_50px_rgba(143,227,82,0.2)] animate-[float_6s_ease-in-out_infinite]"
                />
              ) : (
                <RiddlerCipherTarget />
              )}
            </div>
          </div>
        </div>

        <div className="lg:hidden flex flex-col gap-10 relative z-20">
          <div className="pointer-events-none">
            {characterUrl ? (
              <div className="max-w-[300px] mx-auto">
                <Image
                  src={characterUrl}
                  alt="PlymHack FAQ Artwork"
                  width={300}
                  height={360}
                  className="w-full h-auto drop-shadow-[0_0_20px_rgba(143,227,82,0.18)] animate-[float_6s_ease-in-out_infinite]"
                />
              </div>
            ) : (
              <RiddlerCipherTarget compact />
            )}
          </div>

          <div className="flex flex-col gap-3 w-full">
            {siteConfig.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={`mobile-${item.number}`}
                  className={`rounded-2xl border transition-all duration-300 backdrop-blur-md ${
                    isOpen
                      ? "bg-brand-panel/80 border-brand-acid/40"
                      : "bg-brand-paper/[0.02] border-brand-acid/12"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleIndex(idx)}
                    className="w-full p-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div>
                      <span
                        className={`block font-mono text-[11px] tracking-[0.2em] uppercase mb-1.5 ${
                          isOpen ? "text-brand-acid" : "text-brand-paper/40"
                        }`}
                      >
                        {item.number} {item.category}
                      </span>
                      <span className="block font-bold text-sm sm:text-base text-brand-paper leading-snug">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? "bg-brand-acid text-brand-black rotate-180 shadow-[0_0_15px_rgba(143,227,82,0.55)]"
                          : "bg-brand-paper/5 text-brand-paper/55"
                      }`}
                    >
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
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </button>

                  {isOpen ? (
                    <div className="px-5 pb-5">
                      <div className="border-t border-brand-acid/15 pt-4 text-sm text-brand-paper/65 font-normal leading-relaxed">
                        {item.answer}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
