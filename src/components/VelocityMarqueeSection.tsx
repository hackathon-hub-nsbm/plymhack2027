"use client";

import { useEffect, useRef } from "react";
import { useSiteConfig } from "./SiteConfigProvider";

function wrapOffset(offset: number, span: number): number {
  if (span <= 0) return 0;
  let next = offset % span;
  if (next > 0) next -= span;
  return next;
}

function MarqueeStrip({
  items,
  copyKey,
  muted = false,
}: {
  items: readonly string[];
  copyKey: string;
  muted?: boolean;
}) {
  return (
    <div
      aria-hidden={copyKey !== "a"}
      className="flex shrink-0 items-center whitespace-nowrap"
    >
      {items.map((word) => (
        <span
          key={`${copyKey}-${word}`}
          className="inline-flex items-center whitespace-nowrap"
        >
          <span
            className={`font-display font-black uppercase tracking-[-0.02em] leading-[1.06] text-[clamp(2.35rem,7.2vw,5.6rem)] ${
              muted ? "text-brand-paper/85" : "text-brand-paper"
            }`}
          >
            {word}
          </span>
          <span
            aria-hidden="true"
            className="mx-5 sm:mx-7 md:mx-9 inline-block size-3 sm:size-4 md:size-5 rounded-full bg-brand-acid shrink-0"
          />
        </span>
      ))}
    </div>
  );
}

export function VelocityMarqueeSection() {
  const siteConfig = useSiteConfig();
  const sectionRef = useRef<HTMLElement | null>(null);
  const topTrackRef = useRef<HTMLDivElement | null>(null);
  const bottomTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const topTrack = topTrackRef.current;
    const bottomTrack = bottomTrackRef.current;
    if (!section || !topTrack || !bottomTrack) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    let topSpan = topTrack.scrollWidth / 2;
    let bottomSpan = bottomTrack.scrollWidth / 2;
    let topOffset = 0;
    let bottomOffset = -bottomSpan * 0.5;
    let direction = 1;
    let smoothVelocity = 0;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let inView = true;
    let rafId = 0;

    const measure = () => {
      topSpan = topTrack.scrollWidth / 2;
      bottomSpan = bottomTrack.scrollWidth / 2;
      topOffset = wrapOffset(topOffset, topSpan);
      bottomOffset = wrapOffset(bottomOffset, bottomSpan);
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(topTrack);
    resizeObserver.observe(bottomTrack);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;
        lastScrollY = window.scrollY;
      },
      { rootMargin: "320px 0px" },
    );
    intersectionObserver.observe(section);

    const baseSpeed = 48;
    const scrollFactor = 0.28;
    const maxScrollVelocity = 2800;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const currentScrollY = window.scrollY;
      const deltaY = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      if (inView && dt > 0) {
        const rawVelocity = Math.max(
          -maxScrollVelocity,
          Math.min(maxScrollVelocity, deltaY / dt),
        );
        const smoothing = 1 - Math.exp(-10 * dt);
        smoothVelocity += (rawVelocity - smoothVelocity) * smoothing;

        if (smoothVelocity > 35) {
          direction = 1;
        } else if (smoothVelocity < -35) {
          direction = -1;
        }

        const step =
          (baseSpeed * direction + smoothVelocity * scrollFactor) * dt;
        topOffset = wrapOffset(topOffset - step, topSpan);
        bottomOffset = wrapOffset(bottomOffset + step, bottomSpan);

        topTrack.style.transform = `translate3d(${topOffset.toFixed(2)}px, 0, 0)`;
        bottomTrack.style.transform = `translate3d(${bottomOffset.toFixed(2)}px, 0, 0)`;
      } else {
        smoothVelocity = 0;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    measure();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="PlymHack highlights"
      className="velocity-marquee relative w-full overflow-hidden bg-brand-black border-y border-brand-acid/12 py-12 sm:py-14 md:py-18 z-10 select-none"
    >
      <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">
        <div className="overflow-hidden">
          <div ref={topTrackRef} className="flex w-max will-change-transform">
            <MarqueeStrip items={siteConfig.marquee.topRow} copyKey="a" />
            <MarqueeStrip items={siteConfig.marquee.topRow} copyKey="b" />
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            ref={bottomTrackRef}
            className="flex w-max will-change-transform"
          >
            <MarqueeStrip
              items={siteConfig.marquee.bottomRow}
              copyKey="a"
              muted
            />
            <MarqueeStrip
              items={siteConfig.marquee.bottomRow}
              copyKey="b"
              muted
            />
          </div>
        </div>
      </div>
    </section>
  );
}
