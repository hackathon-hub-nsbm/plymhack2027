"use client";

import type { AwardItem, FaqCampusCard } from "@/data/site";

export function MyHeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% 0%, rgba(46, 84, 158, 0.42) 0%, rgba(11, 31, 58, 0) 64%), linear-gradient(180deg, #07162b 0%, #0b1f3a 52%, #112a50 100%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(247, 249, 252, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(247, 249, 252, 0.04) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          WebkitMaskImage:
            "radial-gradient(ellipse 78% 72% at 50% 42%, #000 35%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 78% 72% at 50% 42%, #000 35%, transparent 100%)",
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-55"
      >
        <circle
          cx="720"
          cy="430"
          r="340"
          stroke="rgba(226, 184, 87, 0.14)"
          strokeWidth="1"
        />
        <circle
          cx="720"
          cy="430"
          r="490"
          stroke="rgba(247, 249, 252, 0.08)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <line
          x1="0"
          y1="430"
          x2="1440"
          y2="430"
          stroke="rgba(226, 184, 87, 0.08)"
          strokeWidth="1"
        />
        <line
          x1="720"
          y1="0"
          x2="720"
          y2="900"
          stroke="rgba(247, 249, 252, 0.06)"
          strokeWidth="1"
        />
      </svg>
      <div
        className="absolute inset-x-0 bottom-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(226, 184, 87, 0.45) 50%, transparent 100%)",
        }}
      />
    </div>
  );
}

export function MyFaqSidePanel({ card }: { card?: FaqCampusCard }) {
  if (!card) return null;

  const handleCtaClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!card.ctaHref?.startsWith("#")) return;
    event.preventDefault();
    const target = document.getElementById(card.ctaHref.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <aside className="my-faq-panel relative overflow-hidden rounded-2xl bg-[#0b1f3a] text-[#f7f9fc] border border-[#1a396b] shadow-[0_20px_44px_rgba(11,31,58,0.16)] p-7 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#e2b857]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 180 180"
        fill="none"
        className="pointer-events-none absolute -top-8 -right-8 size-44 opacity-20"
      >
        <circle cx="90" cy="90" r="68" stroke="#e2b857" strokeWidth="1.2" />
        <circle
          cx="90"
          cy="90"
          r="46"
          stroke="#f7f9fc"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        <path
          d="M90 14 L98 82 L166 90 L98 98 L90 166 L82 98 L14 90 L82 82 Z"
          stroke="#e2b857"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative z-10 flex flex-col gap-6">
        <div>
          <p className="text-xs font-semibold text-[#e2b857] mb-2">
            {card.heading}
          </p>
          <h3 className="font-display text-2xl sm:text-[1.65rem] font-extrabold text-[#f7f9fc] tracking-[-0.025em] leading-tight">
            {card.institution}
          </h3>
          <p className="text-sm text-[#b8c7dc] mt-1.5 leading-relaxed">
            {card.location}
          </p>
        </div>

        <dl className="divide-y divide-[#f7f9fc]/12 border-y border-[#f7f9fc]/12">
          {card.facts.map((fact) => (
            <div
              key={fact.label}
              className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
            >
              <dt className="text-xs font-semibold text-[#b8c7dc] shrink-0">
                {fact.label}
              </dt>
              <dd className="text-sm font-medium text-[#f7f9fc] sm:text-right tabular-nums">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          {card.ctaHref && card.ctaLabel ? (
            <a
              href={card.ctaHref}
              onClick={handleCtaClick}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#e2b857] hover:bg-[#ecc76d] text-[#0b1f3a] font-bold text-sm px-5 py-2.5 transition-[transform,background-color] duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2b857]"
            >
              <span>{card.ctaLabel}</span>
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          ) : null}

          {card.websiteHref && card.websiteLabel ? (
            <a
              href={card.websiteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#e2b857] hover:text-[#f3d98b] underline underline-offset-4 transition-colors duration-200 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e2b857]"
            >
              {card.websiteLabel}
            </a>
          ) : null}
        </div>
      </div>
    </aside>
  );
}

export function MyRewardMedal({ award }: { award: AwardItem }) {
  const isGold = award.tier === "gold";
  const isSilver = award.tier === "silver";

  const strokeColor = isGold ? "#e2b857" : isSilver ? "#1e3c7d" : "#8c5227";
  const innerFill = isGold ? "#122b52" : isSilver ? "#eef3f8" : "#faf5ef";
  const accentFill = isGold ? "#f3d98b" : isSilver ? "#2e549e" : "#a86636";
  const digit = isGold ? "1" : isSilver ? "2" : "3";

  return (
    <div className="size-full flex items-center justify-center">
      <svg
        aria-hidden="true"
        viewBox="0 0 96 96"
        fill="none"
        className="w-full h-full"
      >
        <path
          d="M48 8 L80 20 V48 C80 68 66 82 48 90 C30 82 16 68 16 48 V20 Z"
          fill={innerFill}
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M48 16 L72 25 V47 C72 62.5 61.5 73.5 48 80.5 C34.5 73.5 24 62.5 24 47 V25 Z"
          stroke={accentFill}
          strokeOpacity="0.45"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <polygon
          points="48,23 50.4,28 56,28.6 51.8,32.2 53,37.6 48,34.8 43,37.6 44.2,32.2 40,28.6 45.6,28"
          fill={accentFill}
        />
        <text
          x="48"
          y="64"
          textAnchor="middle"
          fill={strokeColor}
          fontSize="24"
          fontWeight="800"
          fontFamily="var(--font-plus-jakarta-sans), system-ui, sans-serif"
        >
          {digit}
        </text>
      </svg>
    </div>
  );
}
