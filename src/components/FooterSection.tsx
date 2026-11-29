"use client";

import Image from "next/image";
import { type SocialItem, siteConfig } from "@/data/site";
import { HackathonHubWordmark } from "./HackathonHubWordmark";
import { LatticeMark } from "./LatticeMark";
import { useSiteMedia } from "./SiteMediaProvider";

function SocialIcon({ name }: { name: SocialItem["name"] }) {
  switch (name) {
    case "linkedin":
      return (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "facebook":
      return (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "github":
      return (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      );
  }
}

export function FooterSection() {
  const { assets } = useSiteMedia();
  const circleUrl = assets[siteConfig.footer.circleAssetKey];
  const pillarUrl = assets[siteConfig.footer.pillarAssetKey];
  const statueUrl = assets[siteConfig.footer.statueAssetKey];

  return (
    <footer className="w-full relative overflow-hidden bg-brand-black border-t border-brand-acid/12 riddler-pinstripe">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[1100px] h-[1100px] translate-y-1/2 z-0"
        style={{ opacity: 0.22 }}
      >
        <div className="footer-circle-spin relative w-full h-full flex items-center justify-center">
          {circleUrl ? (
            <Image
              src={circleUrl}
              alt=""
              fill
              className="object-contain"
              sizes="1100px"
            />
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 600 600"
              fill="none"
              className="w-full h-full"
            >
              <circle
                cx="300"
                cy="300"
                r="270"
                stroke="#229A48"
                strokeWidth="3"
                strokeDasharray="18 14"
              />
              <circle
                cx="300"
                cy="300"
                r="230"
                stroke="#8FE352"
                strokeWidth="1.5"
                strokeDasharray="6 12"
              />
              <circle
                cx="300"
                cy="300"
                r="185"
                stroke="#C81E24"
                strokeWidth="2"
                strokeDasharray="24 24"
              />
            </svg>
          )}
        </div>
      </div>

      {pillarUrl ? (
        <>
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute bottom-0 left-0 w-[380px] h-[400px] translate-y-16 -ml-4 z-[1] opacity-90"
          >
            <Image
              src={pillarUrl}
              alt=""
              fill
              className="object-contain object-bottom"
              sizes="380px"
            />
          </div>
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute bottom-0 right-0 w-[380px] h-[400px] translate-y-16 -mr-4 z-[1] opacity-90"
            style={{ transform: "translateY(4rem) scaleX(-1)" }}
          >
            <Image
              src={pillarUrl}
              alt=""
              fill
              className="object-contain object-bottom"
              sizes="380px"
            />
          </div>
        </>
      ) : null}

      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 pointer-events-none z-[2]"
        style={{
          background:
            "linear-gradient(to right, #060a07 5%, transparent 28%, transparent 72%, #060a07 95%)",
        }}
      />

      {statueUrl ? (
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none w-[480px] h-[540px] md:w-[540px] md:h-[600px] z-[3] opacity-75 md:opacity-100"
        >
          <Image
            src={statueUrl}
            alt=""
            fill
            className="object-contain object-bottom"
            sizes="(max-width: 768px) 480px, 540px"
          />
        </div>
      ) : null}

      <div className="relative z-[5] flex flex-col pt-16 md:pt-24 pb-6 md:pb-10 px-6 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 mb-10 items-end">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <LatticeMark
              label={siteConfig.logoAlt}
              className="h-16 w-auto mb-5"
            />
            <p className="text-xs md:text-sm text-brand-paper/60 font-normal leading-relaxed max-w-[320px] md:max-w-[280px]">
              {siteConfig.footer.leftDescription}
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end text-center md:text-right">
            <p className="text-xs md:text-sm text-brand-paper/60 font-normal leading-relaxed max-w-[320px] md:max-w-[320px] mb-5">
              {siteConfig.footer.rightDescription}
            </p>

            <div className="flex items-center justify-center md:justify-end gap-3 flex-wrap">
              <a
                href="https://www.nsbm.ac.lk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NSBM Green University Town"
                className="h-12 px-3.5 py-2 rounded-lg bg-brand-paper border border-brand-acid/30 flex items-center justify-center transition-transform duration-300 hover:scale-105"
              >
                <Image
                  src={siteConfig.logos.nsbm}
                  alt="NSBM Green University Town"
                  width={120}
                  height={36}
                  className="h-full w-auto object-contain"
                />
              </a>
              <a
                href="https://www.plymouth.ac.uk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="University of Plymouth"
                className="h-12 px-3.5 py-2 rounded-lg bg-brand-paper border border-brand-acid/30 flex items-center justify-center transition-transform duration-300 hover:scale-105"
              >
                <Image
                  src={siteConfig.logos.plymouth}
                  alt="University of Plymouth"
                  width={130}
                  height={36}
                  className="h-full w-auto object-contain"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto w-full pt-5 border-t border-brand-acid/15 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-brand-paper/45 font-normal">
            {siteConfig.footer.copyright}
          </p>

          <div className="flex items-center gap-3">
            {siteConfig.footer.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="social-glass"
              >
                <SocialIcon name={social.name} />
              </a>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto w-full pt-12 md:pt-16">
          <HackathonHubWordmark
            label="Hackathon Hub NSBM"
            className="w-full h-auto text-brand-paper/90 select-none"
          />
        </div>
      </div>
    </footer>
  );
}
