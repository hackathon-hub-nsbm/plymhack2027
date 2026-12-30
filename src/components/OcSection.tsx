"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef } from "react";
import { useSiteConfig } from "./SiteConfigProvider";
import { useSiteMedia } from "./SiteMediaProvider";

export function OcSection() {
  const siteConfig = useSiteConfig();
  const { assets, coordinators } = useSiteMedia();
  const sectionBgUrl = assets[siteConfig.oc.bgAssetKey];
  const repeatedMembers = useMemo(
    () => [
      ...coordinators.map((m) => ({ ...m, key: `set0-${m.slug}` })),
      ...coordinators.map((m) => ({ ...m, key: `set1-${m.slug}` })),
      ...coordinators.map((m) => ({ ...m, key: `set2-${m.slug}` })),
    ],
    [coordinators],
  );

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const pendingDeltaRef = useRef(0);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track || coordinators.length === 0) return;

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
    const onFocusIn = () => {
      pausedRef.current = true;
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!wrapper.contains(event.relatedTarget as Node | null)) {
        pausedRef.current = false;
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if ((event.target as HTMLElement).closest("a, button")) return;
      draggingRef.current = true;
      pendingDeltaRef.current = 0;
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
    wrapper.addEventListener("focusin", onFocusIn);
    wrapper.addEventListener("focusout", onFocusOut);
    track.addEventListener("pointerdown", onPointerDown);
    track.addEventListener("pointermove", onPointerMove);
    track.addEventListener("pointerup", onPointerEnd);
    track.addEventListener("pointercancel", onPointerEnd);

    let rafId = 0;
    let lastTime = performance.now();
    let subpixelCarry = 0;

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      const oneSetWidth = track.scrollWidth / 3;
      if (oneSetWidth > 0) {
        if (Math.abs(pendingDeltaRef.current) > 0.5) {
          const step = reducedMotion
            ? pendingDeltaRef.current
            : pendingDeltaRef.current * Math.min(1, dt * 0.015);
          const applied =
            Math.abs(pendingDeltaRef.current) < 1.5
              ? pendingDeltaRef.current
              : step;
          pendingDeltaRef.current -= applied;
          subpixelCarry += applied;
          const whole = Math.trunc(subpixelCarry);
          if (whole !== 0) {
            track.scrollLeft += whole;
            subpixelCarry -= whole;
          }
        } else if (
          !pausedRef.current &&
          !draggingRef.current &&
          !reducedMotion
        ) {
          subpixelCarry += dt * 0.045;
          const whole = Math.trunc(subpixelCarry);
          if (whole !== 0) {
            track.scrollLeft += whole;
            subpixelCarry -= whole;
          }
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
      wrapper.removeEventListener("focusin", onFocusIn);
      wrapper.removeEventListener("focusout", onFocusOut);
      track.removeEventListener("pointerdown", onPointerDown);
      track.removeEventListener("pointermove", onPointerMove);
      track.removeEventListener("pointerup", onPointerEnd);
      track.removeEventListener("pointercancel", onPointerEnd);
    };
  }, [coordinators.length]);

  const scrollByCard = (direction: -1 | 1) => {
    pendingDeltaRef.current += direction * 296;
  };

  return (
    <section
      id="oc"
      className="relative w-full bg-brand-black pt-14 pb-20 md:pt-24 md:pb-32 overflow-hidden z-10"
    >
      {sectionBgUrl ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <Image
            src={sectionBgUrl}
            alt=""
            fill
            className="object-cover object-center opacity-[0.18] scale-[1.02]"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-brand-black/45 to-brand-black" />
        </div>
      ) : null}

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="text-left space-y-3">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-brand-acid/85">
              Organizing committee
            </p>
            <h2 className="text-[clamp(1.6rem,5vw,2.75rem)] md:text-5xl font-black title-gradient tracking-[-0.03em] leading-[1.06]">
              {siteConfig.oc.heading}
            </h2>
            <p className="text-brand-paper/65 text-sm md:text-base font-normal max-w-[54ch] leading-relaxed">
              {siteConfig.oc.subtitle}
            </p>
          </div>

          {coordinators.length > 0 ? (
            <div className="hidden md:flex items-center gap-3 shrink-0">
              <button
                type="button"
                aria-label="Scroll team left"
                onClick={() => scrollByCard(-1)}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 bg-brand-panel hover:bg-brand-moss border border-brand-acid/20 hover:border-brand-acid/50 text-brand-paper/80 hover:text-brand-paper active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-acid"
              >
                <svg
                  aria-hidden="true"
                  className="w-5 h-5"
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
                aria-label="Scroll team right"
                onClick={() => scrollByCard(1)}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 bg-brand-panel hover:bg-brand-moss border border-brand-acid/20 hover:border-brand-acid/50 text-brand-paper/80 hover:text-brand-paper active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-acid"
              >
                <svg
                  aria-hidden="true"
                  className="w-5 h-5"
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
            </div>
          ) : null}
        </div>
      </div>

      {coordinators.length === 0 ? (
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 mt-10 relative z-20">
          <div className="rounded-2xl border border-brand-acid/15 bg-brand-panel/50 px-6 py-14 text-center">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-brand-acid/80 mb-2">
              Committee roster loading
            </p>
            <p className="text-sm md:text-base text-brand-paper/65 max-w-[46ch] mx-auto leading-relaxed">
              Organizing committee contacts will appear here shortly. You can
              also reach us on Instagram at @hackathonhub.nsbm.
            </p>
          </div>
        </div>
      ) : (
        <div
          ref={wrapperRef}
          className="relative w-full overflow-hidden mt-8 md:mt-12 z-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-brand-black to-transparent z-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-brand-black to-transparent z-20"
          />

          <div
            ref={trackRef}
            className="flex gap-3 md:gap-4 px-6 md:px-12 py-4 overflow-x-auto hide-scrollbar items-center h-[360px] md:h-[460px] cursor-grab active:cursor-grabbing select-none"
          >
            {repeatedMembers.map((member) => {
              const cardBgKey =
                siteConfig.oc.cardBgAssetKeys[
                  (member.order - 1) % siteConfig.oc.cardBgAssetKeys.length
                ];
              const cardBgUrl = cardBgKey ? assets[cardBgKey] : null;

              return (
                <article
                  key={member.key}
                  className="relative w-[225px] h-[330px] md:w-[280px] md:h-[420px] shrink-0"
                >
                  <div className="relative grid isolate rounded-2xl border border-brand-acid/22 hover:border-brand-acid/55 w-full h-full group overflow-hidden transition-colors duration-300 bg-gradient-to-b from-[#132819] via-[#0b170f] to-brand-black shadow-[0_14px_34px_rgba(3,8,5,0.68),inset_0_1px_0_rgba(137,217,87,0.18)]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                    >
                      {cardBgUrl ? (
                        <Image
                          src={cardBgUrl}
                          alt=""
                          fill
                          draggable={false}
                          className="w-full h-full object-cover object-center scale-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.11]"
                          sizes="(max-width: 768px) 225px, 280px"
                        />
                      ) : null}
                      <div
                        className="absolute inset-0 opacity-85 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background:
                            "radial-gradient(ellipse 74% 52% at 50% 34%, rgba(62, 186, 98, 0.24) 0%, rgba(18, 72, 38, 0.14) 50%, rgba(4, 8, 5, 0.56) 100%)",
                        }}
                      />
                    </div>

                    {member.url ? (
                      <div className="absolute inset-0 z-[1] overflow-hidden">
                        <Image
                          src={member.url}
                          alt={member.name}
                          fill
                          draggable={false}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                          style={{
                            filter:
                              "drop-shadow(0 0 12px rgba(137, 217, 87, 0.2)) drop-shadow(0 14px 24px rgba(3, 8, 5, 0.85))",
                          }}
                          sizes="(max-width: 768px) 225px, 280px"
                        />
                      </div>
                    ) : null}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-[2]"
                    >
                      <div className="absolute inset-0 riddler-halftone opacity-35 mix-blend-overlay" />
                      <div className="absolute inset-x-0 top-0 h-[9%] bg-gradient-to-b from-brand-black/70 to-transparent" />
                    </div>

                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[56%] z-[3] bg-gradient-to-t from-brand-black via-brand-black/85 to-transparent backdrop-blur-md pointer-events-none transition-all duration-500 group-hover:h-[62%]"
                      style={{
                        WebkitMaskImage:
                          "linear-gradient(to top, black 42%, transparent 100%)",
                        maskImage:
                          "linear-gradient(to top, black 42%, transparent 100%)",
                      }}
                    />

                    <div className="relative z-[4] mt-auto p-4 md:p-5 flex flex-col items-center text-center">
                      <h3 className="text-sm md:text-base font-extrabold text-brand-paper leading-tight mb-1">
                        {member.name}
                      </h3>
                      <p className="font-mono text-[11px] md:text-xs font-semibold tracking-wider uppercase text-brand-acid mb-3.5">
                        {member.role}
                      </p>

                      <div className="flex gap-2 w-full">
                        {member.email ? (
                          <a
                            href={`mailto:${member.email}`}
                            className="flex-1 py-2 px-2.5 rounded-lg bg-brand-panel/65 border border-brand-acid/20 backdrop-blur-md hover:bg-brand-emerald/25 hover:border-brand-acid/45 active:scale-[0.98] transition-all duration-200 text-center flex items-center justify-center gap-1.5 text-xs text-brand-paper/85 hover:text-brand-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-acid"
                          >
                            <svg
                              aria-hidden="true"
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <rect x="2" y="4" width="20" height="16" rx="2" />
                              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                            </svg>
                            <span>Email</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            disabled
                            aria-label="Email coming soon"
                            className="flex-1 h-[34px] py-2 px-2.5 rounded-lg bg-brand-paper/[0.03] border border-brand-acid/12 backdrop-blur-md flex items-center justify-center gap-1.5 text-[11px] font-medium text-brand-paper/40 cursor-not-allowed select-none"
                          >
                            <svg
                              aria-hidden="true"
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <rect x="2" y="4" width="20" height="16" rx="2" />
                              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                            </svg>
                            <span>Email soon</span>
                          </button>
                        )}

                        {member.phone ? (
                          <a
                            href={`tel:${member.phone}`}
                            className="flex-1 py-2 px-2.5 rounded-lg bg-brand-panel/65 border border-brand-acid/20 backdrop-blur-md hover:bg-brand-emerald/25 hover:border-brand-acid/45 active:scale-[0.98] transition-all duration-200 text-center flex items-center justify-center gap-1.5 text-xs text-brand-paper/85 hover:text-brand-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-acid"
                          >
                            <svg
                              aria-hidden="true"
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.75"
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
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
