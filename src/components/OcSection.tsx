"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { siteConfig } from "@/data/site";

const REPEATED_MEMBERS = [
  ...siteConfig.oc.members.map((m, i) => ({
    ...m,
    key: `set0-${i}-${m.name}`,
  })),
  ...siteConfig.oc.members.map((m, i) => ({
    ...m,
    key: `set1-${i}-${m.name}`,
  })),
  ...siteConfig.oc.members.map((m, i) => ({
    ...m,
    key: `set2-${i}-${m.name}`,
  })),
];

export function OcSection() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const initScroll = () => {
      const oneSetWidth = track.scrollWidth / 3;
      if (oneSetWidth > 0 && track.scrollLeft < oneSetWidth * 0.25) {
        track.scrollLeft = oneSetWidth;
      }
    };

    initScroll();

    const onEnter = () => {
      pausedRef.current = true;
    };
    const onLeave = () => {
      pausedRef.current = false;
    };
    const onPointerDown = (event: PointerEvent) => {
      if ((event.target as HTMLElement).closest("a, button")) return;
      draggingRef.current = true;
      dragStartXRef.current = event.clientX;
      dragStartScrollRef.current = track.scrollLeft;
      track.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!draggingRef.current) return;
      const delta = event.clientX - dragStartXRef.current;
      track.scrollLeft = dragStartScrollRef.current - delta;
    };
    const onPointerEnd = (event: PointerEvent) => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      if (track.hasPointerCapture(event.pointerId)) {
        track.releasePointerCapture(event.pointerId);
      }
    };

    wrapper.addEventListener("mouseenter", onEnter);
    wrapper.addEventListener("mouseleave", onLeave);
    track.addEventListener("pointerdown", onPointerDown);
    track.addEventListener("pointermove", onPointerMove);
    track.addEventListener("pointerup", onPointerEnd);
    track.addEventListener("pointercancel", onPointerEnd);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      const oneSetWidth = track.scrollWidth / 3;
      if (oneSetWidth > 0) {
        if (!pausedRef.current && !draggingRef.current && !reducedMotion) {
          track.scrollLeft += dt * 0.045;
        }
        if (track.scrollLeft >= oneSetWidth * 2) {
          track.scrollLeft -= oneSetWidth;
        } else if (track.scrollLeft <= oneSetWidth * 0.15) {
          track.scrollLeft += oneSetWidth;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      wrapper.removeEventListener("mouseenter", onEnter);
      wrapper.removeEventListener("mouseleave", onLeave);
      track.removeEventListener("pointerdown", onPointerDown);
      track.removeEventListener("pointermove", onPointerMove);
      track.removeEventListener("pointerup", onPointerEnd);
      track.removeEventListener("pointercancel", onPointerEnd);
    };
  }, []);

  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * 300, behavior: "smooth" });
  };

  return (
    <section
      id="oc"
      className="relative w-full bg-[#010814] pt-10 pb-10 md:py-20 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="text-center md:text-left">
            <h2 className="whitespace-nowrap text-[clamp(1.4rem,5.5vw,2.5rem)] md:text-5xl font-extrabold title-gradient tracking-tight uppercase mb-4">
              {siteConfig.oc.heading}
            </h2>
            <p className="text-white/50 text-sm md:text-base font-light max-w-xl mx-auto md:mx-0 leading-relaxed">
              {siteConfig.oc.subtitle}
            </p>
          </div>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              type="button"
              aria-label="Scroll team left"
              onClick={() => scrollByCard(-1)}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white cursor-pointer"
            >
              <svg
                aria-hidden="true"
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Scroll team right"
              onClick={() => scrollByCard(1)}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white cursor-pointer"
            >
              <svg
                aria-hidden="true"
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={wrapperRef}
        className="relative w-full overflow-hidden bg-[#010814] mt-8 md:mt-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#010814] to-transparent z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#010814] to-transparent z-20"
        />

        <div
          ref={trackRef}
          className="flex gap-3 md:gap-4 px-6 md:px-12 py-4 overflow-x-auto hide-scrollbar items-center h-[360px] md:h-[460px] cursor-grab active:cursor-grabbing select-none"
        >
          {REPEATED_MEMBERS.map((member) => (
            <div
              key={member.key}
              className="relative w-[220px] h-[320px] md:w-[280px] md:h-[420px] shrink-0"
            >
              <div
                className="relative grid isolate border border-white/15 w-full h-full group overflow-hidden"
                style={{
                  background: "rgba(3, 17, 38, 0.4)",
                  borderRadius: "24px",
                  boxShadow:
                    "0 12px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                >
                  {[0, -1.4, -2.8, -4.2].map((delay) => (
                    <span
                      key={delay}
                      className="oc-ring absolute left-1/2 top-[44%] w-[160px] h-[160px] md:w-[210px] md:h-[210px] rounded-full border-[1.5px] border-[#5BB8FF]/20"
                      style={{ animationDelay: `${delay}s` }}
                    />
                  ))}
                </div>

                <div className="absolute inset-0 z-[1] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    draggable={false}
                    className="w-full h-full object-cover object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.14]"
                    style={{ transform: "scale(1.08)" }}
                    sizes="(max-width: 768px) 220px, 280px"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[58%] z-[3] bg-gradient-to-t from-[#010814] via-[#010814]/80 to-transparent backdrop-blur-md pointer-events-none transition-all duration-500 group-hover:h-[64%]"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to top, black 40%, transparent 100%)",
                    maskImage:
                      "linear-gradient(to top, black 40%, transparent 100%)",
                  }}
                />

                <div className="relative z-[4] mt-auto p-4 md:p-5 flex flex-col items-center text-center">
                  <h3 className="text-base md:text-lg font-extrabold text-white leading-tight mb-1">
                    {member.name}
                  </h3>
                  <p className="text-xs md:text-[13px] font-semibold text-[#5BB8FF] mb-3.5">
                    {member.role}
                  </p>

                  <div className="flex gap-2 w-full">
                    <a
                      href={`mailto:${member.email}`}
                      className="flex-1 py-2 px-2.5 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md hover:bg-[#1A6FD4]/20 hover:border-[#5BB8FF]/30 transition-all duration-300 text-center flex items-center justify-center gap-1.5 text-xs text-white/80 hover:text-white"
                    >
                      <svg
                        aria-hidden="true"
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                      <span>Email</span>
                    </a>

                    {member.phone ? (
                      <a
                        href={`tel:${member.phone}`}
                        className="flex-1 py-2 px-2.5 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md hover:bg-[#1A6FD4]/20 hover:border-[#5BB8FF]/30 transition-all duration-300 text-center flex items-center justify-center gap-1.5 text-xs text-white/80 hover:text-white"
                      >
                        <svg
                          aria-hidden="true"
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                        <span>Call</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
