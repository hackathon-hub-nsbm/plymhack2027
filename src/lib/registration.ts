import { type CountryCode, normalizeCountryCode } from "@/lib/country";

export const DEVPOST_SUBMISSION_URL = "https://plymhack-2027.devpost.com/";
export const MIN_TEAM_MEMBERS = 3;
export const MAX_TEAM_MEMBERS = 4;
export const OTP_EXPIRES_MINUTES = 15;

export interface TeamMember {
  role: "leader" | "member";
  name: string;
  email: string;
  whatsapp: string;
}

export interface PublicTeam {
  teamCode: string;
  teamName: string;
  university: string;
  country?: CountryCode;
  leaderEmail: string;
  members: TeamMember[];
  createdAt: number;
  updatedAt: number;
}

export interface TeamPayloadInput {
  teamName: string;
  university: string;
  country?: CountryCode;
  members: TeamMember[];
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TEAM_CODE_PATTERN = /^PH27-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{5}$/;
const TEAM_CODE_SUFFIX_PATTERN = /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{5}$/;
const OTP_PATTERN = /^[0-9]{6}$/;

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function isValidEmail(value: string): boolean {
  const normalized = normalizeEmail(value);
  return normalized.length <= 254 && EMAIL_PATTERN.test(normalized);
}

export function isValidOtpCode(value: string): boolean {
  return OTP_PATTERN.test(value.trim());
}

export function normalizeTeamCode(value: string): string {
  const cleaned = value.trim().toUpperCase().replace(/\s+/g, "");
  if (TEAM_CODE_SUFFIX_PATTERN.test(cleaned)) {
    return `PH27-${cleaned}`;
  }
  return cleaned;
}

export function isValidTeamCode(value: string): boolean {
  return TEAM_CODE_PATTERN.test(normalizeTeamCode(value));
}

export function normalizeWhatsapp(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

export function isValidWhatsapp(value: string): boolean {
  const digits = value.trim().replace(/[\s\-().]/g, "");
  return /^\+?[0-9]{7,15}$/.test(digits);
}

export function validateTeamPayload(
  raw: unknown,
  lockedLeaderEmail: string,
): { ok: true; data: TeamPayloadInput } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "Invalid team payload." };
  }

  const record = raw as Record<string, unknown>;
  const teamName =
    typeof record.teamName === "string" ? record.teamName.trim() : "";
  const university =
    typeof record.university === "string" ? record.university.trim() : "";
  const country = normalizeCountryCode(record.country) ?? undefined;

  if (teamName.length < 2 || teamName.length > 60) {
    return {
      ok: false,
      error: "Team name must be between 2 and 60 characters.",
    };
  }

  if (university.length < 2 || university.length > 120) {
    return {
      ok: false,
      error: "University name must be between 2 and 120 characters.",
    };
  }

  if (!Array.isArray(record.members)) {
    return { ok: false, error: "Provide 3 to 4 team members." };
  }

  if (
    record.members.length < MIN_TEAM_MEMBERS ||
    record.members.length > MAX_TEAM_MEMBERS
  ) {
    return {
      ok: false,
      error: "A team must have 3 to 4 members.",
    };
  }

  const normalizedLeaderEmail = normalizeEmail(lockedLeaderEmail);
  const seenEmails = new Set<string>();
  const members: TeamMember[] = [];

  for (let i = 0; i < record.members.length; i++) {
    const item = record.members[i];
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return { ok: false, error: `Member ${i + 1} details are invalid.` };
    }
    const memberObj = item as Record<string, unknown>;
    const name =
      typeof memberObj.name === "string" ? memberObj.name.trim() : "";
    const emailInput =
      typeof memberObj.email === "string" ? memberObj.email : "";
    const email = i === 0 ? normalizedLeaderEmail : normalizeEmail(emailInput);
    const whatsapp =
      typeof memberObj.whatsapp === "string"
        ? normalizeWhatsapp(memberObj.whatsapp)
        : "";

    if (name.length < 2 || name.length > 80) {
      return {
        ok: false,
        error: `Enter a valid full name for Member ${i + 1}.`,
      };
    }

    if (!isValidEmail(email)) {
      return {
        ok: false,
        error: `Enter a valid email address for Member ${i + 1}.`,
      };
    }

    if (!isValidWhatsapp(whatsapp)) {
      return {
        ok: false,
        error: `Enter a valid WhatsApp number for Member ${i + 1}.`,
      };
    }

    if (seenEmails.has(email)) {
      return {
        ok: false,
        error: "Each team member must use a unique email address.",
      };
    }

    seenEmails.add(email);
    members.push({
      role: i === 0 ? "leader" : "member",
      name,
      email,
      whatsapp,
    });
  }

  return {
    ok: true,
    data: {
      teamName,
      university,
      ...(country ? { country } : {}),
      members,
    },
  };
}
