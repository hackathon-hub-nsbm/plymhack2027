"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [curveOffsets, setCurveOffsets] = useState<number[]>(() =>
    siteConfig.faq.items.map((item) => item.curveY),
  );

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const diverRef = useRef<HTMLDivElement | null>(null);

  const recalcCurves = useCallback(() => {
    const diverEl = diverRef.current;
    if (!diverEl) return;
    const diverRect = diverEl.getBoundingClientRect();
    if (diverRect.height === 0) return;
    const targetY = diverRect.top + diverRect.height * 0.42;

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
      className="relative w-full bg-[#010814] pt-10 pb-12 md:py-20 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-[clamp(1.35rem,5.5vw,2.5rem)] md:text-5xl xl:text-6xl font-extrabold title-gradient tracking-tight uppercase">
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
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="1.5"
                      />
                      <path
                        d={pathD}
                        fill="none"
                        stroke="#5BB8FF"
                        strokeWidth="2.5"
                        strokeDasharray="1000"
                        strokeDashoffset={isOpen ? 0 : 1000}
                        style={{
                          filter: "drop-shadow(0 0 8px rgba(91,184,255,0.8))",
                          transition: "stroke-dashoffset 0.7s ease-out",
                        }}
                      />
                    </svg>
                  </div>

                  <div
                    className={`relative overflow-hidden rounded-2xl border transition-all duration-500 backdrop-blur-md z-10 ${
                      isOpen
                        ? "bg-[#041A3A]/60 border-[#5BB8FF]/40 shadow-[0_0_30px_rgba(91,184,255,0.1)]"
                        : "bg-white/[0.02] border-white/5 hover:bg-white/[0.05]"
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
                            isOpen ? "text-[#5BB8FF]" : "text-white/40"
                          }`}
                        >
                          {item.number} {item.category}
                        </span>
                        <span className="block font-bold text-sm md:text-base text-white tracking-tight uppercase leading-snug">
                          {item.question}
                        </span>
                      </div>

                      <span
                        className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? "bg-[#5BB8FF] text-[#010814] rotate-180 shadow-[0_0_15px_rgba(91,184,255,0.5)]"
                            : "bg-white/5 text-white/50"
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
                        <div className="border-t border-white/10 pt-4 text-sm text-white/60 font-light leading-relaxed">
                          {item.answer}
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="col-span-6 relative flex justify-end items-center h-full z-30 pointer-events-none pt-14">
            <div ref={diverRef} className="w-full max-w-[650px]">
              <Image
                src={siteConfig.faq.diverImage}
                alt="Diver"
                width={650}
                height={780}
                className="w-full h-auto drop-shadow-[0_0_50px_rgba(91,184,255,0.2)] animate-[float_6s_ease-in-out_infinite]"
              />
            </div>
          </div>
        </div>

        <div className="lg:hidden flex flex-col gap-10 relative z-20">
          <div className="max-w-[300px] mx-auto pointer-events-none">
            <Image
              src={siteConfig.faq.diverImage}
              alt="Diver"
              width={300}
              height={360}
              className="w-full h-auto drop-shadow-[0_0_20px_rgba(91,184,255,0.15)] animate-[float_6s_ease-in-out_infinite]"
            />
          </div>

          <div className="flex flex-col gap-3 w-full">
            {siteConfig.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={`mobile-${item.number}`}
                  className={`rounded-2xl border transition-all duration-300 backdrop-blur-md ${
                    isOpen
                      ? "bg-[#041A3A]/40 border-[#5BB8FF]/30"
                      : "bg-white/[0.02] border-white/5"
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
                          isOpen ? "text-[#5BB8FF]" : "text-white/40"
                        }`}
                      >
                        {item.number} {item.category}
                      </span>
                      <span className="block font-bold text-sm sm:text-base text-white leading-snug">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? "bg-[#5BB8FF] text-[#010814] rotate-180 shadow-[0_0_15px_rgba(91,184,255,0.5)]"
                          : "bg-white/5 text-white/50"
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
                      <div className="border-t border-white/10 pt-4 text-sm text-white/60 font-light leading-relaxed">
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
