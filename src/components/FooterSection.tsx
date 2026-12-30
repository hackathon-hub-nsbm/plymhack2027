"use client";

import Image from "next/image";
import Link from "next/link";
import type { SocialItem } from "@/data/site";
import { HackathonHubWordmark } from "./HackathonHubWordmark";
import { LatticeMark } from "./LatticeMark";
import { useSiteConfig } from "./SiteConfigProvider";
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
          strokeWidth="1.75"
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
          strokeWidth="1.75"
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
          strokeWidth="1.75"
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
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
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
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
        </svg>
      );
  }
}

export function FooterSection() {
  const siteConfig = useSiteConfig();
  const isComic = siteConfig.themeMode === "comic";
  const { assets } = useSiteMedia();
  const circleUrl = isComic ? assets[siteConfig.footer.circleAssetKey] : null;
  const pillarUrl = isComic ? assets[siteConfig.footer.pillarAssetKey] : null;
  const statueUrl = isComic ? assets[siteConfig.footer.statueAssetKey] : null;

  return (
    <footer
      className={`site-footer w-full relative overflow-hidden bg-brand-black border-t border-brand-acid/12 ${
        isComic ? "riddler-pinstripe" : ""
      }`}
    >
      {circleUrl ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[780px] h-[780px] md:w-[1120px] md:h-[1120px] z-[0] opacity-30"
        >
          <Image
            src={circleUrl}
            alt=""
            fill
            className="object-contain footer-circle-spin"
            style={{
              filter:
                "drop-shadow(0 0 36px rgba(34, 154, 72, 0.45)) drop-shadow(0 0 72px rgba(137, 217, 87, 0.18))",
            }}
            sizes="(max-width: 768px) 780px, 1120px"
          />
        </div>
      ) : null}

      {isComic ? (
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 pointer-events-none z-[1]"
          style={{
            background:
              "linear-gradient(to right, rgba(6,10,7,0.6) 0%, transparent 24%, transparent 76%, rgba(6,10,7,0.6) 100%)",
          }}
        />
      ) : null}

      {pillarUrl ? (
        <>
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute bottom-0 left-0 w-[340px] h-[420px] translate-y-10 -ml-2 z-[2] opacity-85"
          >
            <Image
              src={pillarUrl}
              alt=""
              fill
              className="object-contain object-bottom"
              style={{ filter: "brightness(1.12) contrast(1.06)" }}
              sizes="340px"
            />
          </div>
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute bottom-0 right-0 w-[340px] h-[420px] translate-y-10 -mr-2 z-[2] opacity-85"
            style={{ transform: "translateY(2.5rem) scaleX(-1)" }}
          >
            <Image
              src={pillarUrl}
              alt=""
              fill
              className="object-contain object-bottom"
              style={{ filter: "brightness(1.12) contrast(1.06)" }}
              sizes="340px"
            />
          </div>
        </>
      ) : null}

      {statueUrl ? (
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none w-[440px] h-[500px] md:w-[540px] md:h-[600px] z-[3] opacity-35 md:opacity-90"
        >
          <Image
            src={statueUrl}
            alt=""
            fill
            className="object-contain object-bottom"
            sizes="(max-width: 768px) 440px, 540px"
          />
        </div>
      ) : null}

      {isComic ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 z-[4]"
            style={{
              background:
                "linear-gradient(to bottom, #060a07 0%, transparent 100%)",
            }}
          />

          <div
            aria-hidden="true"
            className="md:hidden pointer-events-none absolute inset-0 z-[4]"
            style={{
              background:
                "radial-gradient(ellipse 85% 60% at 50% 48%, rgba(6,10,7,0.48) 0%, rgba(6,10,7,0.72) 100%)",
            }}
          />
        </>
      ) : null}

      <div className="relative z-[5] flex flex-col pt-16 md:pt-24 pb-8 md:pb-12 px-6 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 mb-10 items-end">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <LatticeMark
              label={siteConfig.logoAlt}
              className="h-16 w-auto mb-5"
            />
            <p
              className={`text-xs md:text-sm text-brand-paper/78 font-normal leading-relaxed max-w-[320px] md:max-w-[280px] ${
                isComic ? "[text-shadow:0_2px_14px_rgba(3,8,5,0.95)]" : ""
              }`}
            >
              {siteConfig.footer.leftDescription}
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end text-center md:text-right">
            <p
              className={`text-xs md:text-sm text-brand-paper/78 font-normal leading-relaxed max-w-[320px] md:max-w-[320px] ${
                isComic ? "[text-shadow:0_2px_14px_rgba(3,8,5,0.95)]" : ""
              }`}
            >
              {siteConfig.footer.rightDescription}
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto w-full pt-5 border-t border-brand-acid/15 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2">
            <p
              className={`font-mono text-xs text-brand-paper/68 font-normal ${
                isComic ? "[text-shadow:0_2px_12px_rgba(3,8,5,0.95)]" : ""
              }`}
            >
              {siteConfig.footer.copyright}
            </p>
            <nav
              aria-label="Legal and quick links"
              className="flex items-center gap-4"
            >
              {siteConfig.footer.legalLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-mono text-xs text-brand-paper/65 hover:text-brand-acid transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-acid"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="#register"
                className="font-mono text-xs text-brand-paper/65 hover:text-brand-acid transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-acid"
              >
                Register
              </a>
            </nav>
          </div>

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
          {siteConfig.footer.showHackathonHubWordmark ? (
            <HackathonHubWordmark
              label="Hackathon Hub NSBM"
              className="w-full h-auto text-brand-paper/90 select-none"
            />
          ) : siteConfig.footer.wordmarkText ? (
            <p
              aria-hidden="true"
              className="footer-university-wordmark font-display font-black uppercase tracking-[-0.03em] leading-none text-center text-[clamp(2.25rem,8.5vw,6.75rem)] text-brand-paper/90 select-none"
            >
              {siteConfig.footer.wordmarkText}
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
