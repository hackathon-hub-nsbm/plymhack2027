export const COUNTRIES = ["uk", "lk", "eg", "my", "pk"] as const;

export type CountryCode = (typeof COUNTRIES)[number];

export const DEFAULT_COUNTRY: CountryCode = "uk";

const CF_HEADER_TO_COUNTRY: Record<string, CountryCode> = {
  GB: "uk",
  LK: "lk",
  EG: "eg",
  MY: "my",
  PK: "pk",
};

export function isCountryCode(value: unknown): value is CountryCode {
  return (
    typeof value === "string" &&
    (COUNTRIES as readonly string[]).includes(value)
  );
}

export function normalizeCountryCode(value: unknown): CountryCode | null {
  if (typeof value !== "string") {
    return null;
  }
  const normalized = value.trim().toLowerCase();
  return isCountryCode(normalized) ? normalized : null;
}

export function resolveCountryFromHeader(
  cfIpCountry: string | null | undefined,
  devOverride?: string | null,
): CountryCode {
  const override = normalizeCountryCode(devOverride);
  if (override) {
    return override;
  }
  const headerCode = cfIpCountry?.trim().toUpperCase() ?? "";
  return CF_HEADER_TO_COUNTRY[headerCode] ?? DEFAULT_COUNTRY;
}
