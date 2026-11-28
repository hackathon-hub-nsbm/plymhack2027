import Image from "next/image";
import { type SocialItem, siteConfig } from "@/data/site";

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
  return (
    <footer className="w-full relative overflow-hidden bg-[#010814] min-h-[650px] md:min-h-[680px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[1400px] h-[1400px] translate-y-1/2 z-0"
        style={{ opacity: 0.3 }}
      >
        <div className="footer-circle-spin relative w-full h-full">
          <Image
            src={siteConfig.footer.circleSrc}
            alt=""
            fill
            className="object-contain"
            style={{
              filter:
                "brightness(0) saturate(100%) invert(30%) sepia(90%) saturate(1500%) hue-rotate(200deg) brightness(1.6) drop-shadow(0 0 40px #1A6FD4) drop-shadow(0 0 80px rgba(26,111,212,0.4))",
            }}
            sizes="1400px"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute bottom-0 left-0 w-[400px] h-[420px] translate-y-16 -ml-4 z-[1]"
        style={{ opacity: 0.95 }}
      >
        <Image
          src={siteConfig.footer.pillarSrc}
          alt=""
          fill
          className="object-contain object-bottom"
          sizes="400px"
        />
      </div>

      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute bottom-0 right-0 w-[400px] h-[420px] translate-y-16 -mr-4 z-[1]"
        style={{ opacity: 0.95, transform: "translateY(4rem) scaleX(-1)" }}
      >
        <Image
          src={siteConfig.footer.pillarSrc}
          alt=""
          fill
          className="object-contain object-bottom"
          sizes="400px"
        />
      </div>

      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 pointer-events-none z-[2]"
        style={{
          background:
            "linear-gradient(to right, #01050A 5%, transparent 28%, transparent 72%, #01050A 95%)",
        }}
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none w-[520px] h-[610px] md:w-[560px] md:h-[660px] z-[3] opacity-75 md:opacity-100"
      >
        <Image
          src={siteConfig.footer.statueSrc}
          alt=""
          fill
          className="object-contain object-bottom"
          sizes="(max-width: 768px) 520px, 560px"
        />
        <div
          className="absolute bottom-0 inset-x-0 h-12"
          style={{
            background: "linear-gradient(to top, #01050A, transparent)",
          }}
        />
      </div>

      <div className="absolute bottom-0 inset-x-0 pb-8 px-6 md:px-8 lg:px-12 z-[5]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6 mb-8 items-end">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="relative w-[185px] h-[60px] mb-4">
              <Image
                src={siteConfig.logo}
                alt={siteConfig.logoAlt}
                fill
                className="object-contain md:object-left"
                sizes="185px"
              />
            </div>
            <p className="text-xs md:text-sm text-white/55 font-light leading-relaxed max-w-[320px] md:max-w-[240px]">
              {siteConfig.footer.leftDescription}
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end text-center md:text-right">
            <p className="text-xs md:text-sm text-white/55 font-light leading-relaxed max-w-[320px] md:max-w-[280px] mb-4">
              {siteConfig.footer.rightDescription}
            </p>
            <div className="relative w-[280px] sm:w-[320px] h-[44px] overflow-hidden flex items-center justify-center md:justify-end">
              <Image
                src={siteConfig.footer.organizersLogoSrc}
                alt="Organizers"
                width={320}
                height={180}
                className="w-full h-[140px] object-contain"
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-5 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40 font-normal">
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
