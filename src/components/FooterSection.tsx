"use client";

import Image from "next/image";
import { type SocialItem, siteConfig } from "@/data/site";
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
    case "youtube":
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
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
        </svg>
      );
    case "tiktok":
      return (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
        </svg>
      );
  }
}

export function FooterSection() {
  const { assets } = useSiteMedia();
  const logoUrl = assets[siteConfig.logoAssetKey];
  const nsbmUrl = assets[siteConfig.nsbmLogoKey];
  const plymouthUrl = assets[siteConfig.plymouthLogoKey];
  const circleUrl = assets[siteConfig.footer.circleAssetKey];
  const pillarUrl = assets[siteConfig.footer.pillarAssetKey];
  const statueUrl = assets[siteConfig.footer.statueAssetKey];

  return (
    <footer className="w-full relative overflow-hidden bg-brand-black border-t border-brand-acid/12 min-h-[540px] md:min-h-[580px] riddler-pinstripe">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[1100px] h-[1100px] translate-y-1/2 z-0"
        style={{ opacity: 0.25 }}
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
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-10 flex justify-center z-[2] select-none"
        >
          <span className="font-display text-[13rem] md:text-[17rem] font-black leading-none text-brand-emerald/[0.08]">
            ?
          </span>
        </div>
      )}

      <div className="relative z-[5] flex flex-col justify-end min-h-[540px] md:min-h-[580px] pb-8 pt-20 px-6 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 mb-10 items-end">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            {logoUrl ? (
              <div className="relative w-[195px] h-[60px] mb-4">
                <Image
                  src={logoUrl}
                  alt={siteConfig.logoAlt}
                  fill
                  className="object-contain md:object-left"
                  sizes="195px"
                />
              </div>
            ) : (
              <span className="font-display text-2xl font-black tracking-wider text-brand-paper mb-4">
                PLYM<span className="text-brand-acid">HACK</span>
              </span>
            )}
            <p className="text-xs md:text-sm text-brand-paper/60 font-normal leading-relaxed max-w-[320px] md:max-w-[280px]">
              {siteConfig.footer.leftDescription}
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end text-center md:text-right">
            <p className="text-xs md:text-sm text-brand-paper/60 font-normal leading-relaxed max-w-[320px] md:max-w-[320px] mb-5">
              {siteConfig.footer.rightDescription}
            </p>

            {nsbmUrl || plymouthUrl ? (
              <div className="flex items-center justify-center md:justify-end gap-3 flex-wrap">
                {nsbmUrl ? (
                  <div className="h-12 px-3.5 py-2 rounded-lg bg-brand-paper border border-brand-acid/30 flex items-center justify-center">
                    <Image
                      src={nsbmUrl}
                      alt="NSBM Green University Town"
                      width={120}
                      height={36}
                      className="h-full w-auto object-contain mix-blend-multiply"
                    />
                  </div>
                ) : null}
                {plymouthUrl ? (
                  <div className="h-12 px-3.5 py-2 rounded-lg bg-brand-paper border border-brand-acid/30 flex items-center justify-center">
                    <Image
                      src={plymouthUrl}
                      alt="University of Plymouth"
                      width={130}
                      height={36}
                      className="h-full w-auto object-contain mix-blend-multiply"
                    />
                  </div>
                ) : null}
              </div>
            ) : null}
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
      </div>
    </footer>
  );
}
