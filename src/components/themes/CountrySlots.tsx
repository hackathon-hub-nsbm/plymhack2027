"use client";

import type { AwardItem, FaqCampusCard } from "@/data/site";
import type { CountryCode } from "@/lib/country";
import { EgFaqSidePanel, EgHeroBackdrop, EgRewardMedal } from "./eg";
import { MyFaqSidePanel, MyHeroBackdrop, MyRewardMedal } from "./my";
import { PkFaqSidePanel, PkHeroBackdrop, PkRewardMedal } from "./pk";
import { UkFaqSidePanel, UkHeroBackdrop, UkRewardMedal } from "./uk";

export function CountryHeroBackdrop({ country }: { country: CountryCode }) {
  switch (country) {
    case "uk":
      return <UkHeroBackdrop />;
    case "eg":
      return <EgHeroBackdrop />;
    case "my":
      return <MyHeroBackdrop />;
    case "pk":
      return <PkHeroBackdrop />;
    default:
      return null;
  }
}

export function CountryFaqSidePanel({
  country,
  card,
}: {
  country: CountryCode;
  card?: FaqCampusCard;
}) {
  switch (country) {
    case "uk":
      return <UkFaqSidePanel card={card} />;
    case "eg":
      return <EgFaqSidePanel card={card} />;
    case "my":
      return <MyFaqSidePanel card={card} />;
    case "pk":
      return <PkFaqSidePanel card={card} />;
    default:
      return null;
  }
}

export function CountryRewardMedal({
  country,
  award,
}: {
  country: CountryCode;
  award: AwardItem;
}) {
  switch (country) {
    case "uk":
      return <UkRewardMedal award={award} />;
    case "eg":
      return <EgRewardMedal award={award} />;
    case "my":
      return <MyRewardMedal award={award} />;
    case "pk":
      return <PkRewardMedal award={award} />;
    default:
      return null;
  }
}
