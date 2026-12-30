"use client";

import Image from "next/image";
import { PixelCanvas } from "./PixelCanvas";
import { useSiteConfig } from "./SiteConfigProvider";
import { useSiteMedia } from "./SiteMediaProvider";
import { CountryRewardMedal } from "./themes/CountrySlots";

export function RewardsSection() {
  const siteConfig = useSiteConfig();
  const isComic = siteConfig.themeMode === "comic";
  const { assets } = useSiteMedia();

  return (
    <section
      id="rewards"
      className="relative w-full bg-brand-black pt-14 pb-20 md:pt-24 md:pb-32 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12 md:mb-16 pb-8 border-b border-brand-acid/15">
          <div className="space-y-3">
            {isComic ? (
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-brand-acid/85">
                {siteConfig.rewards.eyebrow}
              </p>
            ) : null}
            <h2 className="text-[clamp(1.6rem,4.8vw,2.75rem)] md:text-5xl font-black title-gradient tracking-[-0.03em] leading-[1.06]">
              {siteConfig.rewards.heading}
            </h2>
          </div>
          <p className="text-brand-paper/65 text-sm md:text-base font-normal max-w-[44ch] leading-relaxed">
            {siteConfig.rewards.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {siteConfig.rewards.items.map((award) => {
            const isChampion = award.tier === "gold";
            const badgeUrl = isComic ? assets[award.assetKey] : null;

            const orderClass =
              award.tier === "gold"
                ? "order-1 md:order-2 z-10"
                : award.tier === "silver"
                  ? "order-2 md:order-1"
                  : "order-3 md:order-3";

            return (
              <article
                key={award.rank}
                className={`reward-card reward-card--${award.tier} ${orderClass} group relative rounded-2xl p-7 md:p-8 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1 backdrop-blur-2xl ${
                  isComic
                    ? isChampion
                      ? "bg-gradient-to-b from-[#162519] via-[#0d1910] to-[#060a07] shadow-[inset_0_1px_0_rgba(212,155,56,0.35),0_20px_48px_rgba(3,8,5,0.72)]"
                      : "bg-gradient-to-b from-brand-panel/90 to-brand-black shadow-[inset_0_1px_0_rgba(238,242,232,0.08),var(--shadow-soft)]"
                    : "bg-brand-panel border border-brand-acid/15 shadow-[var(--shadow-soft)]"
                }`}
                style={
                  isComic
                    ? {
                        border: isChampion
                          ? `1px solid ${award.borderRgba}`
                          : "1px solid rgba(137, 217, 87, 0.16)",
                      }
                    : undefined
                }
              >
                {isComic && isChampion ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent 0%, #d49b38 50%, transparent 100%)",
                    }}
                  />
                ) : null}

                {!isComic ? (
                  <div
                    aria-hidden="true"
                    className={`reward-top-bar reward-top-bar--${award.tier} pointer-events-none absolute inset-x-0 top-0 h-[3px]`}
                    style={{ backgroundColor: award.accentHex }}
                  />
                ) : null}

                {isComic ? (
                  <>
                    <PixelCanvas
                      colors={award.colors}
                      gap={12}
                      speed={26}
                      opacity={0.34}
                    />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-16 -right-16 w-64 h-64 rounded-full blur-3xl transition-opacity duration-500 opacity-25 group-hover:opacity-50"
                      style={{
                        background: `radial-gradient(circle, ${award.glowRgba} 0%, transparent 70%)`,
                        opacity: isChampion ? 0.42 : undefined,
                      }}
                    />
                  </>
                ) : null}

                <div className="relative z-20 flex flex-col items-center text-center py-4">
                  <div className="h-28 flex items-center justify-center mb-6">
                    <div
                      className={`relative flex items-center justify-center ${
                        isChampion ? "size-[104px]" : "size-[84px]"
                      }`}
                    >
                      {isComic ? (
                        badgeUrl ? (
                          <Image
                            src={badgeUrl}
                            alt={`${award.rank} place emblem`}
                            width={isChampion ? 104 : 84}
                            height={isChampion ? 104 : 84}
                            className="w-full h-full object-contain"
                            style={{
                              filter: `drop-shadow(0 4px 16px ${award.accentHex}55)`,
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
                                strokeWidth="2"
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
                        )
                      ) : (
                        <CountryRewardMedal
                          country={siteConfig.country}
                          award={award}
                        />
                      )}
                    </div>
                  </div>

                  <div
                    className={`reward-rank reward-rank--${award.tier} font-display tabular-nums font-black tracking-tight leading-none mb-2.5 text-[2.75rem] md:text-[3.1rem]`}
                    style={
                      isComic
                        ? {
                            background: `linear-gradient(180deg, ${award.accentHex} 0%, rgba(238,242,232,0.88) 100%)`,
                            WebkitBackgroundClip: "text",
                            backgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                          }
                        : {
                            color: award.accentHex,
                          }
                    }
                  >
                    {award.rank}
                  </div>

                  <h3 className="reward-title text-base font-bold text-brand-paper mb-6 tracking-[-0.01em]">
                    {award.title}
                  </h3>

                  <div className="reward-prize-wrap w-full pt-5 border-t border-brand-acid/12 flex flex-col items-center">
                    <div
                      className="reward-prize font-display tabular-nums font-black text-brand-paper tracking-tight text-[clamp(1.6rem,2.5vw,2.15rem)] leading-tight"
                      style={
                        isComic
                          ? {
                              textShadow: `0 0 22px ${award.glowRgba}`,
                            }
                          : undefined
                      }
                    >
                      {award.prize}
                    </div>

                    <span
                      className={`reward-sublabel mt-2 ${
                        isComic
                          ? "font-mono text-[10px] font-semibold tracking-[0.2em] text-brand-paper/50 uppercase"
                          : "text-xs font-medium text-brand-paper/65"
                      }`}
                    >
                      {award.sublabel}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
