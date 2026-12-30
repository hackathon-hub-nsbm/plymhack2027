"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PixelCanvas } from "./PixelCanvas";
import { useSiteConfig } from "./SiteConfigProvider";
import { useSiteMedia } from "./SiteMediaProvider";

export function AboutSection() {
  const siteConfig = useSiteConfig();
  const isComic = siteConfig.themeMode === "comic";
  const { assets } = useSiteMedia();
  const topLeftUrl = isComic
    ? assets[siteConfig.about.floatingArtifacts.topLeft]
    : null;
  const topRightUrl = isComic
    ? assets[siteConfig.about.floatingArtifacts.topRight]
    : null;
  const bottomCenterUrl = isComic
    ? assets[siteConfig.about.floatingArtifacts.bottomCenter]
    : null;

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
      className="relative w-full bg-brand-black pt-16 md:pt-28 pb-8 md:pb-14 overflow-hidden z-10"
    >
      {isComic ? (
        <>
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
                "radial-gradient(circle, rgba(137, 217, 87, 0.08) 0%, transparent 70%)",
            }}
          />
        </>
      ) : null}

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 flex flex-col space-y-6 lg:pt-4">
            <h2 className="text-[clamp(1.65rem,4.4vw,2.75rem)] md:text-4xl lg:text-5xl font-black title-gradient tracking-[-0.03em] leading-[1.06] text-left">
              {siteConfig.about.headingPrefix} {siteConfig.about.headingBrand}
            </h2>

            <div className="space-y-5 text-[1rem] md:text-[1.06rem] text-brand-paper/70 font-normal leading-[1.7] max-w-[65ch] relative z-20">
              {siteConfig.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="flex justify-start pt-2">
              <span
                aria-disabled="true"
                className="btn-secondary opacity-70 cursor-not-allowed select-none w-full max-w-sm sm:w-auto !px-6 !py-3.5 text-sm sm:text-base text-center whitespace-nowrap"
              >
                <span>{siteConfig.about.bookletLabel}</span>
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-brand-acid/85 px-2 py-0.5 rounded-md bg-brand-emerald/20 border border-brand-acid/25">
                  Soon
                </span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 relative z-20 pt-4 lg:pt-8">
            {topLeftUrl ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-30 -top-11 -left-5 sm:-top-12 sm:-left-9 lg:-top-16 lg:-left-20 w-[84px] sm:w-[110px] lg:w-[140px] xl:w-[155px]"
                style={{
                  transform: `translate3d(0, ${-parallaxOffset * 0.2}px, 0) rotate(12deg)`,
                }}
              >
                <Image
                  src={topLeftUrl}
                  alt=""
                  width={320}
                  height={320}
                  className="w-full h-auto comic-float animate-[float_7s_ease-in-out_infinite] drop-shadow-[0_20px_30px_rgba(3,8,5,0.68)]"
                />
              </div>
            ) : null}

            {topRightUrl ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-30 -top-8 -right-3 sm:-top-9 sm:-right-5 lg:-top-12 lg:-right-12 xl:-right-14 w-[86px] sm:w-[110px] lg:w-[140px] xl:w-[160px] opacity-90"
                style={{
                  transform: `translate3d(0, ${parallaxOffset * 0.2}px, 0) rotate(-14deg)`,
                }}
              >
                <Image
                  src={topRightUrl}
                  alt=""
                  width={300}
                  height={300}
                  className="w-full h-auto comic-float animate-[float_8.4s_ease-in-out_1.1s_infinite] drop-shadow-[0_20px_30px_rgba(3,8,5,0.68)]"
                />
              </div>
            ) : null}

            {bottomCenterUrl ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-30 -bottom-22 sm:-bottom-24 lg:-bottom-28 left-1/2 -translate-x-1/2 w-[132px] sm:w-[155px] lg:w-[175px] xl:w-[195px] opacity-95"
                style={{
                  transform: `translate3d(0, ${-parallaxOffset * 0.14}px, 0)`,
                }}
              >
                <Image
                  src={bottomCenterUrl}
                  alt=""
                  width={340}
                  height={220}
                  className="w-full h-auto comic-float animate-[float_6.6s_ease-in-out_0.5s_infinite] drop-shadow-[0_20px_30px_rgba(3,8,5,0.68)]"
                />
              </div>
            ) : null}

            <div className="grid grid-cols-2 gap-4 sm:gap-5 relative z-20">
              {siteConfig.about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className={`about-stat-card ${
                    stat.featured
                      ? isComic
                        ? "about-stat-card--featured col-span-2 min-h-[240px] pb-16 sm:pb-20"
                        : "about-stat-card--featured col-span-2 min-h-[210px]"
                      : "col-span-1 min-h-[195px]"
                  } relative overflow-hidden rounded-2xl bg-brand-panel/75 backdrop-blur-xl border border-brand-acid/15 shadow-[inset_0_1px_0_rgba(238,242,232,0.08),var(--shadow-soft)] transition-all duration-300 hover:bg-brand-moss/65 hover:border-brand-acid/35 group flex flex-col items-center justify-center text-center p-6`}
                >
                  {isComic ? (
                    <PixelCanvas
                      colors="#14532d,#229a48,#89d957"
                      gap={10}
                      speed={22}
                      opacity={0.28}
                    />
                  ) : null}
                  <div className="relative z-10 flex flex-col items-center">
                    <span
                      className={`about-stat-value ${
                        stat.featured ? "about-stat-value--featured" : ""
                      } font-display tabular-nums whitespace-nowrap text-[clamp(1.65rem,4.5vw,2.5rem)] md:text-5xl font-black mb-2 tracking-tight text-brand-paper`}
                      style={
                        isComic
                          ? stat.featured
                            ? {
                                background:
                                  "linear-gradient(135deg, #89d957 0%, #eef2e8 65%)",
                                WebkitBackgroundClip: "text",
                                backgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                filter:
                                  "drop-shadow(0 0 18px rgba(137, 217, 87, 0.32))",
                              }
                            : {
                                color: "#eef2e8",
                              }
                          : undefined
                      }
                    >
                      {stat.value}
                    </span>
                    <span className="about-stat-label text-sm md:text-base font-semibold text-brand-paper/92 mb-1.5">
                      {stat.label}
                    </span>
                    <span
                      className={`about-stat-sublabel ${
                        isComic
                          ? "font-mono text-[10px] md:text-[11px] font-medium tracking-[0.14em] uppercase text-brand-acid/65"
                          : "text-xs md:text-sm font-medium text-brand-paper/65"
                      } ${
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

        <div className="w-full mt-28 md:mt-36 relative z-20">
          <p
            className={`${
              isComic
                ? "font-mono text-xs font-semibold tracking-[0.18em] uppercase text-brand-paper/50"
                : "text-sm font-semibold text-brand-paper/70"
            } mb-5 text-left md:text-center`}
          >
            {siteConfig.about.video.caption}
          </p>

          <div className="relative w-full rounded-3xl p-[1px] group">
            {isComic ? (
              <>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-3xl opacity-65 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(137,217,87,0) 0%, rgba(137,217,87,0.72) 45%, rgba(34,154,72,0.55) 55%, rgba(137,217,87,0) 100%)",
                    backgroundSize: "200% 100%",
                    animation: "shimmerBorder 3.4s linear infinite",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-3xl bg-brand-emerald opacity-[0.07] blur-2xl pointer-events-none"
                />
              </>
            ) : null}

            <div className="about-video-shell relative rounded-3xl bg-brand-black/95 p-3 md:p-4 border border-brand-acid/15 shadow-[var(--shadow-elevated)]">
              <div
                className={`about-video-stage relative aspect-video w-full overflow-hidden rounded-2xl bg-brand-panel/60 border border-brand-acid/15 flex flex-col items-center justify-center text-center px-6 ${
                  isComic ? "riddler-halftone" : ""
                }`}
              >
                <div
                  className={`about-video-badge flex items-center justify-center size-16 md:size-20 rounded-full border border-brand-acid/30 bg-brand-black/75 mb-5 ${
                    isComic ? "shadow-[0_0_32px_rgba(34,154,72,0.28)]" : ""
                  }`}
                >
                  {isComic ? (
                    <span className="font-display text-3xl md:text-4xl font-black text-brand-acid">
                      ?
                    </span>
                  ) : (
                    <svg
                      aria-hidden="true"
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="text-brand-emerald translate-x-0.5"
                    >
                      <polygon points="6 4 20 12 6 20 6 4" />
                    </svg>
                  )}
                </div>
                <span
                  className={`${
                    isComic
                      ? "font-mono text-xs tracking-[0.22em] uppercase text-brand-acid font-semibold"
                      : "text-base font-bold text-brand-paper"
                  } mb-2`}
                >
                  {siteConfig.about.video.placeholderTitle}
                </span>
                <p className="text-sm md:text-base text-brand-paper/65 max-w-[46ch] font-normal leading-relaxed">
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
