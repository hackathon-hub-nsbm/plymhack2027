"use client";

import type { AwardItem, FaqCampusCard } from "@/data/site";

export function PkHeroBackdrop() {
  return null;
}

export function PkFaqSidePanel({ card }: { card?: FaqCampusCard }) {
  return card ? <div>{card.heading}</div> : null;
}

export function PkRewardMedal({ award }: { award: AwardItem }) {
  return (
    <span className="font-display tabular-nums text-2xl font-bold">
      {award.rank}
    </span>
  );
}
