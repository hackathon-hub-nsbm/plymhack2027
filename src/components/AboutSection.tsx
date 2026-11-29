"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";
import { PixelCanvas } from "./PixelCanvas";
import { useSiteMedia } from "./SiteMediaProvider";

export function AboutSection() {
  const { assets } = useSiteMedia();
  const topLeftUrl = assets[siteConfig.about.floatingArtifacts.topLeft];
  const topRightUrl = assets[siteConfig.about.floatingArtifacts.topRight];
  const bottomCenterUrl =
    assets[siteConfig.about.floatingArtifacts.bottomCenter];

  const sectionRef = useRef<HTMLElement | null>(null);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = (vh - rect.top) / (vh + rect.height);
      const clamped = Math.max(0, Math.min(1, progress));
      setParallaxOffset((clamped - 0.5) * 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-brand-black pt-14 md:pt-28 pb-0 overflow-hidden z-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[600px] h-[600px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 154, 72, 0.16) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-[760px] h-[760px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(143, 227, 82, 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-6 flex flex-col space-y-6 lg:pt-4">
            <h2 className="text-[clamp(1.5rem,4.6vw,2.6rem)] md:text-4xl lg:text-5xl font-black title-gradient tracking-tight leading-[1.08] text-center lg:text-left uppercase">
              {siteConfig.about.headingPrefix} {siteConfig.about.headingBrand}
            </h2>

            <div
              lang="en"
              className="space-y-5 text-[1rem] md:text-[1.1rem] text-brand-paper/65 font-normal leading-relaxed relative z-30 text-justify hyphens-auto"
              style={{ textAlignLast: "left" }}
            >
              {siteConfig.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="flex justify-center lg:justify-start pt-2">
              <span
                aria-disabled="true"
                className="btn-secondary opacity-70 cursor-not-allowed select-none w-full max-w-sm sm:max-w-xs !px-6 !py-3.5 text-sm sm:text-base text-center whitespace-nowrap"
              >
                <span>{siteConfig.about.bookletLabel}</span>
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-acid/80 px-2 py-0.5 rounded bg-brand-emerald/20 border border-brand-acid/25">
                  Soon
                </span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 relative z-30 pt-4 lg:pt-8">
            {topLeftUrl ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-[60] -top-11 -left-5 sm:-top-12 sm:-left-9 lg:-top-16 lg:-left-20 w-[84px] sm:w-[110px] lg:w-[140px] xl:w-[155px]"
                style={{
                  transform: `translate3d(0, ${-parallaxOffset * 0.2}px, 0) rotate(12deg)`,
                }}
              >
                <Image
                  src={topLeftUrl}
                  alt=""
                  width={320}
                  height={320}
                  className="w-full h-auto comic-float animate-[float_7s_ease-in-out_infinite] drop-shadow-[0_20px_30px_rgba(0,0,0,0.55)]"
                />
              </div>
            ) : null}

            {topRightUrl ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-[60] -top-8 -right-3 sm:-top-9 sm:-right-5 lg:-top-12 lg:-right-12 xl:-right-14 w-[86px] sm:w-[110px] lg:w-[140px] xl:w-[160px] opacity-90"
                style={{
                  transform: `translate3d(0, ${parallaxOffset * 0.2}px, 0) rotate(-14deg)`,
                }}
              >
                <Image
                  src={topRightUrl}
                  alt=""
                  width={300}
                  height={300}
                  className="w-full h-auto comic-float animate-[float_8.4s_ease-in-out_1.1s_infinite] drop-shadow-[0_20px_30px_rgba(0,0,0,0.55)]"
                />
              </div>
            ) : null}

            {bottomCenterUrl ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-[60] -bottom-22 sm:-bottom-24 lg:-bottom-28 left-1/2 -translate-x-1/2 w-[132px] sm:w-[155px] lg:w-[175px] xl:w-[195px] opacity-95"
                style={{
                  transform: `translate3d(0, ${-parallaxOffset * 0.14}px, 0)`,
                }}
              >
                <Image
                  src={bottomCenterUrl}
                  alt=""
                  width={340}
                  height={220}
                  className="w-full h-auto comic-float animate-[float_6.6s_ease-in-out_0.5s_infinite] drop-shadow-[0_20px_30px_rgba(0,0,0,0.55)]"
                />
              </div>
            ) : null}

            <div className="grid grid-cols-2 gap-5 relative z-30">
              {siteConfig.about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className={`${
                    stat.featured
                      ? "col-span-2 min-h-[240px] pb-16 sm:pb-20"
                      : "col-span-1 min-h-[195px]"
                  } relative overflow-hidden rounded-2xl bg-brand-panel/75 backdrop-blur-xl border border-brand-acid/15 shadow-sm transition-all duration-500 hover:bg-brand-moss/65 hover:border-brand-acid/35 group flex flex-col items-center justify-center text-center p-6`}
                >
                  <PixelCanvas
                    colors="#14532d,#229a48,#8fe352"
                    gap={10}
                    speed={22}
                    opacity={0.28}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{
                      boxShadow: "inset 0 0 24px rgba(143, 227, 82, 0.08)",
                    }}
                  />
                  <div className="relative z-10 flex flex-col items-center">
                    <span
                      className="font-display whitespace-nowrap text-[clamp(1.65rem,4.5vw,2.5rem)] md:text-5xl font-black mb-2 tracking-tight"
                      style={
                        stat.featured
                          ? {
                              background:
                                "linear-gradient(135deg, #8fe352 0%, #eef2e8 65%)",
                              WebkitBackgroundClip: "text",
                              backgroundClip: "text",
                              WebkitTextFillColor: "transparent",
                              filter:
                                "drop-shadow(0 0 18px rgba(143, 227, 82, 0.35))",
                            }
                          : {
                              color: "#eef2e8",
                            }
                      }
                    >
                      {stat.value}
                    </span>
                    <span className="text-sm md:text-base font-semibold text-brand-paper/90 mb-1.5">
                      {stat.label}
                    </span>
                    <span
                      className={`font-mono text-[10px] md:text-[11px] font-medium tracking-[0.16em] uppercase text-brand-acid/55 ${
                        stat.featured ? "max-w-[280px]" : "max-w-[200px]"
                      } leading-relaxed`}
                    >
                      {stat.sublabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full mt-28 md:mt-36 relative z-50">
          <p className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-brand-paper/45 mb-6 text-center">
            {siteConfig.about.video.caption}
          </p>

          <div className="relative w-full rounded-[1.75rem] p-[1px] group">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[1.75rem] opacity-65 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(143,227,82,0) 0%, rgba(143,227,82,0.75) 45%, rgba(200,30,36,0.55) 55%, rgba(143,227,82,0) 100%)",
                backgroundSize: "200% 100%",
                animation: "shimmerBorder 3.4s linear infinite",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[1.75rem] bg-brand-emerald opacity-[0.07] blur-2xl pointer-events-none"
            />

            <div className="relative rounded-[1.75rem] bg-brand-black/95 p-3 md:p-5 border border-brand-acid/15">
              <div className="relative aspect-video w-full overflow-hidden rounded-[1.15rem] bg-brand-panel/60 border border-brand-acid/15 flex flex-col items-center justify-center text-center px-6 riddler-halftone">
                <div className="flex items-center justify-center size-16 md:size-20 rounded-full border border-brand-acid/30 bg-brand-black/75 mb-5 shadow-[0_0_32px_rgba(34,154,72,0.28)]">
                  <span className="font-display text-3xl md:text-4xl font-black text-brand-crimson">
                    ?
                  </span>
                </div>
                <span className="font-mono text-xs tracking-[0.26em] uppercase text-brand-acid font-bold mb-2">
                  {siteConfig.about.video.placeholderTitle}
                </span>
                <p className="text-sm md:text-base text-brand-paper/55 max-w-md font-normal">
                  {siteConfig.about.video.placeholderSubtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
