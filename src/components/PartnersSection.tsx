"use client";

import Image from "next/image";
import { siteConfig } from "@/data/site";
import { useSiteMedia } from "./SiteMediaProvider";

export function PartnersSection() {
  const { assets } = useSiteMedia();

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
          <h2 className="whitespace-nowrap text-[clamp(1.5rem,6vw,2.5rem)] md:text-5xl xl:text-6xl font-black title-gradient tracking-tight uppercase">
            {siteConfig.partners.heading}
          </h2>
          <p className="text-brand-paper/55 text-sm md:text-base font-normal max-w-xl leading-relaxed">
            {siteConfig.partners.subtitle}
          </p>
          <div className="mt-2 h-px w-full max-w-sm bg-gradient-to-r from-transparent via-brand-acid/45 to-transparent" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-16 mb-8 sm:mb-10">
          <a
            href="https://www.plymouth.ac.uk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="University of Plymouth"
            className="opacity-95 hover:opacity-100 transition-all duration-300 hover:scale-105"
          >
            <Image
              src={siteConfig.logos.plymouthDark}
              alt="University of Plymouth"
              width={866}
              height={179}
              className="h-10 sm:h-12 md:h-14 w-auto select-none"
            />
          </a>

          <a
            href="https://www.nsbm.ac.lk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="NSBM Green University Town"
            className="opacity-95 hover:opacity-100 transition-all duration-300 hover:scale-105"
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

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-7 sm:gap-x-12 sm:gap-y-8 md:gap-x-14">
          <a
            href="https://new.deltauniv.edu.eg"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Delta University for Science and Technology"
            className="opacity-95 hover:opacity-100 transition-all duration-300 hover:scale-105"
          >
            <Image
              src={siteConfig.logos.deltaUniversity}
              alt="Delta University for Science and Technology"
              width={2777}
              height={589}
              className="h-11 sm:h-[54px] md:h-[60px] w-auto select-none"
            />
          </a>

          <a
            href="https://peninsulacollege.edu.my"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Peninsula College"
            className="opacity-95 hover:opacity-100 transition-all duration-300 hover:scale-105"
          >
            <Image
              src={siteConfig.logos.peninsulaCollege}
              alt="Peninsula College"
              width={937}
              height={193}
              className="h-9 sm:h-11 md:h-[52px] w-auto select-none"
            />
          </a>

          <a
            href="https://uol.edu.pk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="The University of Lahore"
            className="opacity-95 hover:opacity-100 transition-all duration-300 hover:scale-105"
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

        {repeatedSponsors.length > 0 ? (
          <div className="mt-8 overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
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
        ) : null}
      </div>
    </section>
  );
}
