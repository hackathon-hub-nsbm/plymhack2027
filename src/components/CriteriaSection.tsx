"use client";

import Image from "next/image";
import { useSiteConfig } from "./SiteConfigProvider";
import { useSiteMedia } from "./SiteMediaProvider";

export function CriteriaSection() {
  const siteConfig = useSiteConfig();
  const isComic = siteConfig.themeMode === "comic";
  const { assets } = useSiteMedia();

  return (
    <section
      id="criteria"
      className="relative w-full bg-brand-black pt-14 pb-20 md:pt-24 md:pb-32 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            {isComic ? (
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-brand-acid/80">
                {siteConfig.criteria.eyebrow}
              </p>
            ) : null}
            <h2 className="text-[clamp(1.6rem,4.6vw,2.6rem)] md:text-4xl lg:text-[2.75rem] font-black title-gradient tracking-[-0.03em] leading-[1.06]">
              {siteConfig.criteria.heading}
            </h2>
            <p className="text-sm md:text-base text-brand-paper/65 leading-[1.65] max-w-[36ch]">
              {siteConfig.criteria.subtitle}
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col divide-y divide-brand-acid/15 border-y border-brand-acid/15">
            {siteConfig.criteria.items.map((item) => {
              const iconUrl = isComic ? assets[item.assetKey] : null;

              return (
                <article
                  key={item.code}
                  className="criteria-row group grid grid-cols-1 sm:grid-cols-[auto_1fr] items-center gap-6 sm:gap-8 py-8 sm:py-9 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-2xl transition-colors duration-300 hover:bg-brand-panel/55"
                >
                  <div className="criteria-icon-tile relative size-28 sm:size-32 shrink-0 rounded-xl overflow-hidden bg-brand-panel/70 border border-brand-acid/15 shadow-[inset_0_1px_0_rgba(238,242,232,0.08)] flex items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 [mask-image:radial-gradient(ellipse_62%_62%_at_50%_50%,#000_65%,transparent_100%)]"
                      style={{
                        backgroundImage: `linear-gradient(to right, ${item.gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${item.gridColor} 1px, transparent 1px)`,
                        backgroundSize: "18px 18px",
                      }}
                    />
                    <div className="relative z-10 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                      {iconUrl ? (
                        <Image
                          src={iconUrl}
                          alt={item.title}
                          width={96}
                          height={96}
                          className="size-20 sm:size-24 object-contain drop-shadow-[0_12px_20px_rgba(3,8,5,0.65)]"
                        />
                      ) : (
                        <span className="criteria-step-num font-display tabular-nums text-3xl font-black text-brand-acid">
                          {item.code}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-start text-left">
                    <span
                      className={`${
                        isComic
                          ? "font-mono tabular-nums text-[11px] font-semibold tracking-[0.2em] uppercase text-brand-acid/85"
                          : "criteria-step-label text-sm font-semibold text-brand-emerald tabular-nums"
                      } mb-2`}
                    >
                      Step {item.code}
                    </span>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-extrabold text-brand-paper mb-2.5 tracking-[-0.02em] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-[0.95rem] text-brand-paper/68 font-normal leading-[1.68] max-w-[56ch]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
