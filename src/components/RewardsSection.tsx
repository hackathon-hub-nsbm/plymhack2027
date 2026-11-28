"use client";

import Image from "next/image";
import { siteConfig } from "@/data/site";
import { PixelCanvas } from "./PixelCanvas";
import { useSiteMedia } from "./SiteMediaProvider";

export function RewardsSection() {
  const { assets } = useSiteMedia();

  return (
    <section
      id="rewards"
      className="relative w-full bg-brand-black pt-12 pb-12 md:py-24 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-[3px] w-6 bg-brand-crimson" />
            <span className="eyebrow">{siteConfig.rewards.eyebrow}</span>
            <span className="h-[3px] w-6 bg-brand-crimson" />
          </div>
          <h2 className="text-[clamp(1.35rem,4.8vw,2.5rem)] md:text-5xl lg:text-6xl font-black title-gradient tracking-tight leading-[1.05] mb-5 uppercase">
            {siteConfig.rewards.heading}
          </h2>
          <p className="text-brand-paper/55 text-sm md:text-base font-normal max-w-2xl mx-auto leading-relaxed">
            {siteConfig.rewards.subtitle}
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-stretch justify-center gap-6">
          {siteConfig.rewards.items.map((award) => {
            const isChampion = award.tier === "gold";
            const badgeUrl = assets[award.assetKey];

            const orderClass =
              award.tier === "gold"
                ? "order-1 md:order-2 md:flex-[1.05] md:scale-[1.05] z-10"
                : award.tier === "silver"
                  ? "order-2 md:order-1 md:flex-1"
                  : "order-3 md:order-3 md:flex-1";

            return (
              <div
                key={award.rank}
                className={`${orderClass} group transition-transform duration-500`}
              >
                <div
                  className={`relative h-full rounded-2xl p-6 md:p-8 flex flex-col justify-between overflow-hidden transition-all duration-500 ${
                    isChampion
                      ? "min-h-[440px] md:min-h-[470px]"
                      : "min-h-[370px]"
                  }`}
                  style={{
                    background:
                      "linear-gradient(155deg, #0f1f13 0%, #060a07 100%)",
                    backdropFilter: "blur(32px) saturate(1.4)",
                    WebkitBackdropFilter: "blur(32px) saturate(1.4)",
                    border: isChampion
                      ? `1px solid ${award.borderRgba}`
                      : "1px solid rgba(143, 227, 82, 0.14)",
                    boxShadow: isChampion
                      ? "0 0 0 1px rgba(212, 155, 56, 0.18), 0 0 42px rgba(212, 155, 56, 0.12)"
                      : "none",
                  }}
                >
                  <PixelCanvas
                    colors={award.colors}
                    gap={12}
                    speed={26}
                    opacity={0.38}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-16 -right-16 w-64 h-64 rounded-full blur-3xl transition-opacity duration-500 opacity-25 group-hover:opacity-55"
                    style={{
                      background: `radial-gradient(circle, ${award.glowRgba} 0%, transparent 70%)`,
                      opacity: isChampion ? 0.4 : undefined,
                    }}
                  />

                  <div className="relative z-20 flex flex-col items-center text-center my-auto py-4">
                    <div
                      className="relative flex items-center justify-center mb-6"
                      style={{
                        width: isChampion ? "104px" : "84px",
                        height: isChampion ? "104px" : "84px",
                      }}
                    >
                      {badgeUrl ? (
                        <Image
                          src={badgeUrl}
                          alt={`${award.rank} Place Emblem`}
                          width={isChampion ? 104 : 84}
                          height={isChampion ? 104 : 84}
                          className="w-full h-full object-contain"
                          style={{
                            filter: `drop-shadow(0 4px 16px ${award.accentHex}60)`,
                          }}
                        />
                      ) : (
                        <div
                          className="size-full flex items-center justify-center"
                          style={{
                            filter: `drop-shadow(0 0 18px ${award.glowRgba})`,
                          }}
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 80 80"
                            fill="none"
                            className="w-full h-full"
                          >
                            <polygon
                              points="40,4 72,40 40,76 8,40"
                              stroke={award.accentHex}
                              strokeWidth="2.2"
                              fill="rgba(6, 10, 7, 0.72)"
                            />
                            <polygon
                              points="40,14 62,40 40,66 18,40"
                              stroke={award.accentHex}
                              strokeOpacity="0.45"
                              strokeWidth="1.5"
                            />
                            <text
                              x="40"
                              y="47"
                              textAnchor="middle"
                              fill={award.accentHex}
                              fontSize="24"
                              fontWeight="900"
                              fontFamily="var(--font-unbounded), sans-serif"
                            >
                              ?
                            </text>
                          </svg>
                        </div>
                      )}
                    </div>

                    <div
                      className="font-display font-black tracking-tight leading-none mb-2"
                      style={{
                        fontSize: isChampion ? "3.25rem" : "2.6rem",
                        background: `linear-gradient(180deg, ${award.accentHex} 0%, rgba(238,242,232,0.85) 100%)`,
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {award.rank}
                    </div>

                    <h3 className="text-sm md:text-base font-bold text-brand-paper mb-5 tracking-wide">
                      {award.title}
                    </h3>

                    <div
                      className="font-display font-black text-brand-paper tracking-tight"
                      style={{
                        fontSize: isChampion
                          ? "clamp(1.8rem, 3vw, 2.4rem)"
                          : "clamp(1.45rem, 2.4vw, 1.9rem)",
                        lineHeight: 1.1,
                        textShadow: `0 0 22px ${award.glowRgba}`,
                      }}
                    >
                      {award.prize}
                    </div>

                    <span className="font-mono mt-2.5 text-[10px] font-bold tracking-[0.22em] text-brand-paper/45 uppercase">
                      {award.sublabel}
                    </span>
                  </div>

                  <div className="border-t border-brand-acid/10 pt-4 text-center relative z-20">
                    <span className="font-mono text-[10px] text-brand-paper/35 tracking-widest font-semibold">
                      {award.footer}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="font-mono text-center text-brand-paper/45 text-xs mt-12 tracking-wide font-medium leading-relaxed max-w-2xl mx-auto">
          {siteConfig.rewards.perks}
        </p>
      </div>
    </section>
  );
}
