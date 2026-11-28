"use client";

import Image from "next/image";
import { siteConfig } from "@/data/site";
import { useSiteMedia } from "./SiteMediaProvider";

export function PartnersSection() {
  const { assets } = useSiteMedia();
  const nsbmUrl = assets[siteConfig.nsbmLogoKey];
  const plymouthUrl = assets[siteConfig.plymouthLogoKey];

  const activeSponsors = siteConfig.partners.slots
    .map((slot) => ({
      ...slot,
      url: assets[slot.key],
    }))
    .filter((item): item is typeof item & { url: string } => Boolean(item.url));

  const repeatedSponsors =
    activeSponsors.length > 0
      ? [
          ...activeSponsors.map((item) => ({ ...item, uid: `a-${item.key}` })),
          ...activeSponsors.map((item) => ({ ...item, uid: `b-${item.key}` })),
        ]
      : [];

  return (
    <section
      id="partners"
      className="relative w-full bg-brand-black pt-10 pb-14 md:py-24 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="flex flex-col items-center justify-center w-full mb-12 text-center gap-3">
          <div className="inline-flex items-center gap-3">
            <span className="h-[3px] w-6 bg-brand-crimson" />
            <span className="eyebrow">{siteConfig.partners.eyebrow}</span>
            <span className="h-[3px] w-6 bg-brand-crimson" />
          </div>
          <h2 className="whitespace-nowrap text-[clamp(1.5rem,6vw,2.5rem)] md:text-5xl xl:text-6xl font-black title-gradient tracking-tight uppercase">
            {siteConfig.partners.heading}
          </h2>
          <p className="text-brand-paper/55 text-sm md:text-base font-normal max-w-xl leading-relaxed">
            {siteConfig.partners.subtitle}
          </p>
          <div className="mt-2 h-px w-full max-w-sm bg-gradient-to-r from-transparent via-brand-acid/45 to-transparent" />
        </div>

        {nsbmUrl || plymouthUrl ? (
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mb-8">
            {nsbmUrl ? (
              <a
                href="https://www.nsbm.ac.lk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NSBM Green University Town"
                className="flex items-center justify-center h-24 w-56 md:h-28 md:w-64 rounded-xl bg-brand-paper px-6 py-4 border border-brand-acid/35 shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-105"
              >
                <Image
                  src={nsbmUrl}
                  alt="NSBM Green University Town"
                  width={220}
                  height={90}
                  className="max-h-full max-w-full w-auto h-auto object-contain mix-blend-multiply"
                />
              </a>
            ) : null}

            {plymouthUrl ? (
              <a
                href="https://www.plymouth.ac.uk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="University of Plymouth"
                className="flex items-center justify-center h-24 w-56 md:h-28 md:w-64 rounded-xl bg-brand-paper px-6 py-4 border border-brand-acid/35 shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-105"
              >
                <Image
                  src={plymouthUrl}
                  alt="University of Plymouth"
                  width={220}
                  height={90}
                  className="max-h-full max-w-full w-auto h-auto object-contain mix-blend-multiply"
                />
              </a>
            ) : null}
          </div>
        ) : null}

        {repeatedSponsors.length > 0 ? (
          <div className="overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div
              className="partners-marquee-track flex w-max items-center"
              style={{ gap: "72px" }}
            >
              {repeatedSponsors.map((partner) =>
                partner.href ? (
                  <a
                    key={partner.uid}
                    href={partner.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={partner.name}
                    className="flex h-20 w-40 shrink-0 items-center justify-center md:h-24 md:w-56 transition-transform duration-300 hover:scale-105"
                  >
                    <Image
                      src={partner.url}
                      alt={partner.name}
                      width={224}
                      height={96}
                      className="pointer-events-none max-h-full max-w-full w-auto h-auto select-none object-contain"
                    />
                  </a>
                ) : (
                  <div
                    key={partner.uid}
                    className="flex h-20 w-40 shrink-0 items-center justify-center md:h-24 md:w-56"
                  >
                    <Image
                      src={partner.url}
                      alt={partner.name}
                      width={224}
                      height={96}
                      className="pointer-events-none max-h-full max-w-full w-auto h-auto select-none object-contain"
                    />
                  </div>
                ),
              )}
            </div>
          </div>
        ) : (
          <p className="font-mono text-center text-[11px] tracking-[0.22em] uppercase text-brand-paper/35 mt-4">
            INDUSTRY PARTNER ANNOUNCEMENTS COMING SOON
          </p>
        )}
      </div>
    </section>
  );
}
