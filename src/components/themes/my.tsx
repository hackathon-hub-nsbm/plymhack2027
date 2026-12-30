"use client";

import type { AwardItem, FaqCampusCard } from "@/data/site";

export function MyHeroBackdrop() {
  return null;
}

export function MyFaqSidePanel({ card }: { card?: FaqCampusCard }) {
  return card ? <div>{card.heading}</div> : null;
}

export function MyRewardMedal({ award }: { award: AwardItem }) {
  return (
    <span className="font-display tabular-nums text-2xl font-bold">
      {award.rank}
    </span>
  );
}
