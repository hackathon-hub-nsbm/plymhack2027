"use client";

import Image from "next/image";
import { siteConfig } from "@/data/site";
import { useSiteMedia } from "./SiteMediaProvider";

export function CriteriaSection() {
  const { assets } = useSiteMedia();

  return (
    <section
      id="criteria"
      className="relative w-full bg-brand-black pt-10 pb-12 md:py-24 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-[3px] w-6 bg-brand-crimson" />
            <span className="eyebrow">{siteConfig.criteria.eyebrow}</span>
            <span className="h-[3px] w-6 bg-brand-crimson" />
          </div>
          <h2 className="text-[clamp(1.4rem,4.8vw,2.5rem)] md:text-5xl font-black title-gradient tracking-tight uppercase">
            {siteConfig.criteria.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {siteConfig.criteria.items.map((item) => {
            const iconUrl = assets[item.assetKey];

            return (
              <div
                key={item.title}
                className="relative p-[1px] rounded-2xl bg-gradient-to-b from-brand-acid/25 via-brand-emerald/15 to-brand-paper/5 overflow-hidden group transition-all duration-300"
              >
                <div className="relative p-6 sm:p-8 md:p-10 rounded-[15px] bg-brand-black h-full w-full flex flex-col items-center text-center group-hover:bg-brand-panel/90 transition-colors duration-300 z-20">
                  <div className="relative mx-auto size-36 md:size-44 mb-6 [mask-image:radial-gradient(ellipse_55%_55%_at_50%_50%,#000_70%,transparent_100%)]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `linear-gradient(to right, ${item.gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${item.gridColor} 1px, transparent 1px)`,
                        backgroundSize: "22px 22px",
                      }}
                    />
                    <div className="absolute inset-0 m-auto flex size-24 md:size-32 items-center justify-center transition-transform duration-500 group-hover:scale-110">
                      {iconUrl ? (
                        <Image
                          src={iconUrl}
                          alt={item.title}
                          width={128}
                          height={128}
                          className="w-24 h-24 md:w-28 md:h-28 object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.45)]"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center size-20 md:size-24 rounded-xl border border-brand-acid/30 bg-brand-panel/85 shadow-[0_0_24px_rgba(34,154,72,0.2)]">
                          <span className="font-mono text-[10px] tracking-[0.2em] text-brand-acid/80">
                            CLUE
                          </span>
                          <span className="font-display text-2xl md:text-3xl font-black text-brand-paper leading-none mt-1">
                            {item.code}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg md:text-xl font-extrabold text-brand-paper mb-3 tracking-tight leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm text-brand-paper/55 font-normal leading-relaxed max-w-xs">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
