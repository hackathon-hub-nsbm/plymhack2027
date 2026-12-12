"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { type PartnerSlot, siteConfig } from "@/data/site";
import { useSiteMedia } from "./SiteMediaProvider";

interface ActiveSponsor extends PartnerSlot {
  url: string;
}

const MAX_VISIBLE_SLOTS = 5;

function SponsorSlotStrip({ sponsors }: { sponsors: ActiveSponsor[] }) {
  const slotCount = Math.min(MAX_VISIBLE_SLOTS, sponsors.length);
  const [visibleIndices, setVisibleIndices] = useState<number[]>(() =>
    Array.from({ length: slotCount }, (_, idx) => idx),
  );
  const visibleRef = useRef<number[]>(visibleIndices);
  const slotItemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const stripRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (sponsors.length <= MAX_VISIBLE_SLOTS) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    let turn = 0;
    let nextQueueCursor = MAX_VISIBLE_SLOTS % sponsors.length;
    let cancelled = false;
    let timer: gsap.core.Tween | null = null;
    let activeTween: gsap.core.Tween | null = null;

    const scheduleNext = (delaySeconds: number) => {
      if (cancelled) return;
      timer = gsap.delayedCall(delaySeconds, runSwap);
    };

    const runSwap = () => {
      if (cancelled) return;
      if (document.hidden) {
        scheduleNext(2.4);
        return;
      }

      const slotIndex = turn % MAX_VISIBLE_SLOTS;
      const axis = turn % 2 === 0 ? "yPercent" : "xPercent";
      const targetEl = slotItemRefs.current[slotIndex];
      turn += 1;

      if (!targetEl) {
        scheduleNext(2.4);
        return;
      }

      const currentSet = new Set(visibleRef.current);
      let candidate = nextQueueCursor;
      for (let step = 0; step < sponsors.length; step += 1) {
        const idx = (nextQueueCursor + step) % sponsors.length;
        if (!currentSet.has(idx)) {
          candidate = idx;
          nextQueueCursor = (idx + 1) % sponsors.length;
          break;
        }
      }

      activeTween = gsap.to(targetEl, {
        [axis]: -115,
        opacity: 0,
        duration: 0.42,
        ease: "power2.in",
        onComplete: () => {
          if (cancelled) return;
          const updated = [...visibleRef.current];
          updated[slotIndex] = candidate;
          visibleRef.current = updated;
          setVisibleIndices(updated);

          window.requestAnimationFrame(() => {
            if (cancelled) return;
            const incomingEl = slotItemRefs.current[slotIndex];
            if (!incomingEl) {
              scheduleNext(2.4);
              return;
            }
            activeTween = gsap.fromTo(
              incomingEl,
              { [axis]: 115, opacity: 0 },
              {
                [axis]: 0,
                opacity: 1,
                duration: 0.56,
                ease: "power3.out",
                clearProps: "transform",
                onComplete: () => {
                  scheduleNext(2.4);
                },
              },
            );
          });
        },
      });
    };

    scheduleNext(2.6);

    return () => {
      cancelled = true;
      timer?.kill();
      activeTween?.kill();
    };
  }, [sponsors.length]);

  const slotIds = Array.from(
    { length: slotCount },
    (_, slotNumber) => `sponsor-slot-${slotNumber}`,
  );

  return (
    <div
      ref={stripRef}
      className="mt-10 md:mt-12 pt-10 border-t border-brand-acid/15"
    >
      <div
        className={
          slotCount === MAX_VISIBLE_SLOTS
            ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 items-center gap-6 md:gap-10"
            : "flex flex-wrap items-center justify-center gap-8 md:gap-14"
        }
      >
        {slotIds.map((slotId, slotPosition) => {
          const sponsor =
            sponsors[visibleIndices[slotPosition] ?? slotPosition];
          if (!sponsor) return null;

          const logoNode = (
            <Image
              src={sponsor.url}
              alt={sponsor.name}
              width={180}
              height={64}
              className="pointer-events-none max-h-10 md:max-h-12 max-w-[140px] w-auto h-auto select-none object-contain brightness-0 invert opacity-80 hover:opacity-100 transition-opacity duration-300"
            />
          );

          return (
            <div
              key={slotId}
              className="h-14 md:h-16 flex items-center justify-center overflow-hidden"
            >
              <div
                ref={(el) => {
                  slotItemRefs.current[slotPosition] = el;
                }}
                className="flex items-center justify-center will-change-transform"
              >
                {sponsor.href ? (
                  <a
                    href={sponsor.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={sponsor.name}
                    className="flex items-center justify-center rounded-lg transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-acid"
                  >
                    {logoNode}
                  </a>
                ) : (
                  logoNode
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function PartnersSection() {
  const { assets } = useSiteMedia();
  const sectionRef = useRef<HTMLElement | null>(null);

  const activeSponsors: ActiveSponsor[] = siteConfig.partners.slots
    .map((slot) => ({
      ...slot,
      url: assets[slot.key],
    }))
    .filter((item): item is ActiveSponsor => Boolean(item.url));

  const sponsorSignature = activeSponsors.map((item) => item.key).join("|");

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    let hasPlayed = false;
    const ctx = gsap.context(() => {
      gsap.set(".partners-header", { y: 18, opacity: 0 });
      gsap.set(".partners-uni-logo", { y: 20, opacity: 0 });
    }, root);

    const playEntrance = () => {
      if (hasPlayed) return;
      hasPlayed = true;
      ctx.add(() => {
        const tl = gsap.timeline();
        tl.to(".partners-header", {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "opacity,transform",
        }).to(
          ".partners-uni-logo",
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "opacity,transform",
          },
          "-=0.35",
        );
      });
    };

    const rect = root.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      playEntrance();
      return () => ctx.revert();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          playEntrance();
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(root);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="partners"
      ref={sectionRef}
      className="relative w-full bg-brand-black border-y border-brand-acid/18 pt-14 pb-20 md:pt-20 md:pb-28 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="partners-header flex flex-col items-start text-left w-full pb-8 md:pb-10 border-b border-brand-acid/15 gap-3">
          <h2 className="text-[clamp(1.6rem,5vw,2.6rem)] md:text-4xl xl:text-5xl font-black title-gradient tracking-[-0.03em] leading-[1.06]">
            {siteConfig.partners.heading}
          </h2>
          <p className="text-brand-paper/65 text-sm md:text-base font-normal max-w-[54ch] leading-relaxed">
            {siteConfig.partners.subtitle}
          </p>
        </div>

        <div className="pt-10 md:pt-12 flex flex-col gap-8 sm:gap-10">
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-16">
            <div className="partners-uni-logo">
              <a
                href="https://www.plymouth.ac.uk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="University of Plymouth"
                className="block rounded-lg opacity-95 hover:opacity-100 transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-acid"
              >
                <Image
                  src={siteConfig.logos.plymouthDark}
                  alt="University of Plymouth"
                  width={866}
                  height={179}
                  className="h-10 sm:h-12 md:h-14 w-auto select-none"
                />
              </a>
            </div>

            <div className="partners-uni-logo">
              <a
                href="https://www.nsbm.ac.lk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NSBM Green University Town"
                className="block rounded-lg opacity-95 hover:opacity-100 transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-acid"
              >
                <Image
                  src={siteConfig.logos.nsbmDark}
                  alt="NSBM Green University Town"
                  width={448}
                  height={202}
                  className="h-14 sm:h-16 md:h-[74px] w-auto -translate-y-0.5 sm:-translate-y-1 select-none"
                />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-7 sm:gap-x-12 sm:gap-y-8 md:gap-x-14">
            <div className="partners-uni-logo">
              <a
                href="https://new.deltauniv.edu.eg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Delta University for Science and Technology"
                className="block rounded-lg opacity-95 hover:opacity-100 transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-acid"
              >
                <Image
                  src={siteConfig.logos.deltaUniversity}
                  alt="Delta University for Science and Technology"
                  width={2777}
                  height={589}
                  className="h-11 sm:h-[54px] md:h-[60px] w-auto select-none"
                />
              </a>
            </div>

            <div className="partners-uni-logo">
              <a
                href="https://peninsulacollege.edu.my"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Peninsula College"
                className="block rounded-lg opacity-95 hover:opacity-100 transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-acid"
              >
                <Image
                  src={siteConfig.logos.peninsulaCollege}
                  alt="Peninsula College"
                  width={937}
                  height={193}
                  className="h-9 sm:h-11 md:h-[52px] w-auto select-none"
                />
              </a>
            </div>

            <div className="partners-uni-logo">
              <a
                href="https://uol.edu.pk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The University of Lahore"
                className="block rounded-lg opacity-95 hover:opacity-100 transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-acid"
              >
                <Image
                  src={siteConfig.logos.universityOfLahore}
                  alt="The University of Lahore"
                  width={190}
                  height={81}
                  className="h-11 sm:h-[54px] md:h-[62px] w-auto select-none"
                />
              </a>
            </div>
          </div>
        </div>

        {activeSponsors.length > 0 ? (
          <SponsorSlotStrip key={sponsorSignature} sponsors={activeSponsors} />
        ) : null}
      </div>
    </section>
  );
}
