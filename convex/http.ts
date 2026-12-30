import { httpRouter } from "convex/server";
import { internal } from "./_generated/api";
import type { Id } from "./_generated/dataModel";
import { env, httpAction } from "./_generated/server";

const TEAM_CODE_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const TEAM_CODE_PREFIX = "PH27-";
const TEAM_CODE_SUFFIX_LENGTH = 5;

function constantTimeEqual(a: string, b: string): boolean {
  const maxLen = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < maxLen; i++) {
    const codeA = i < a.length ? a.charCodeAt(i) : 0;
    const codeB = i < b.length ? b.charCodeAt(i) : 0;
    diff |= codeA ^ codeB;
  }
  return diff === 0;
}

function isAuthorized(req: Request): boolean {
  const secret = env.REGISTRATION_BRIDGE_SECRET;
  if (!secret) {
    return false;
  }
  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return false;
  }
  const supplied = authHeader.slice(7);
  return constantTimeEqual(supplied, secret);
}

function unauthorizedResponse() {
  return Response.json({ error: "Unauthorized" }, { status: 401 });
}

function badRequestResponse(error: string) {
  return Response.json({ error }, { status: 400 });
}

async function readJsonBody(
  req: Request,
): Promise<Record<string, unknown> | null> {
  try {
    const parsed: unknown = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

function readNonEmptyString(
  obj: Record<string, unknown>,
  key: string,
): string | null {
  const value = obj[key];
  if (typeof value !== "string") {
    return null;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

type CountryCode = "uk" | "lk" | "eg" | "my" | "pk";

const VALID_COUNTRIES: readonly CountryCode[] = ["uk", "lk", "eg", "my", "pk"];

function readOptionalCountry(
  obj: Record<string, unknown>,
): CountryCode | undefined {
  const value = obj.country;
  if (typeof value !== "string") {
    return undefined;
  }
  const normalized = value.trim().toLowerCase();
  return (VALID_COUNTRIES as readonly string[]).includes(normalized)
    ? (normalized as CountryCode)
    : undefined;
}

type ParsedMember = {
  role: "leader" | "member";
  name: string;
  email: string;
  whatsapp: string;
};

function parseMembers(raw: unknown): ParsedMember[] | null {
  if (!Array.isArray(raw) || raw.length < 3 || raw.length > 4) {
    return null;
  }
  const members: ParsedMember[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return null;
    }
    const record = item as Record<string, unknown>;
    const role = record.role;
    const name = readNonEmptyString(record, "name");
    const email = readNonEmptyString(record, "email");
    const whatsapp = readNonEmptyString(record, "whatsapp");
    if (
      (role !== "leader" && role !== "member") ||
      !name ||
      !email ||
      !whatsapp
    ) {
      return null;
    }
    members.push({ role, name, email, whatsapp });
  }
  return members;
}

function generateCandidateTeamCodes(count: number): string[] {
  const codes: string[] = [];
  const bytes = new Uint8Array(TEAM_CODE_SUFFIX_LENGTH);
  for (let i = 0; i < count; i++) {
    crypto.getRandomValues(bytes);
    let suffix = "";
    for (let j = 0; j < TEAM_CODE_SUFFIX_LENGTH; j++) {
      suffix += TEAM_CODE_ALPHABET[bytes[j] % TEAM_CODE_ALPHABET.length];
    }
    codes.push(`${TEAM_CODE_PREFIX}${suffix}`);
  }
  return codes;
}

const http = httpRouter();

http.route({
  path: "/internal/registration/request-otp",
  method: "POST",
  handler: httpAction(async (ctx, req) => {
    if (!isAuthorized(req)) return unauthorizedResponse();
    const body = await readJsonBody(req);
    if (!body) return badRequestResponse("Invalid JSON body.");

    const email = readNonEmptyString(body, "email");
    const codeHash = readNonEmptyString(body, "codeHash");
    if (!email || !codeHash) {
      return badRequestResponse("Missing email or codeHash.");
    }

    const result = await ctx.runMutation(
      internal.registration.createOtpChallenge,
      { email, codeHash },
    );
    return Response.json(result, { status: 200 });
  }),
});

http.route({
  path: "/internal/registration/rollback-otp",
  method: "POST",
  handler: httpAction(async (ctx, req) => {
    if (!isAuthorized(req)) return unauthorizedResponse();
    const body = await readJsonBody(req);
    if (!body) return badRequestResponse("Invalid JSON body.");

    const verificationId = readNonEmptyString(body, "verificationId");
    const email = readNonEmptyString(body, "email");
    if (!verificationId || !email) {
      return badRequestResponse("Missing verificationId or email.");
    }

    await ctx.runMutation(internal.registration.rollbackOtpChallenge, {
      verificationId: verificationId as Id<"emailVerifications">,
      email,
    });
    return Response.json({ ok: true }, { status: 200 });
  }),
});

http.route({
  path: "/internal/registration/verify-otp",
  method: "POST",
  handler: httpAction(async (ctx, req) => {
    if (!isAuthorized(req)) return unauthorizedResponse();
    const body = await readJsonBody(req);
    if (!body) return badRequestResponse("Invalid JSON body.");

    const email = readNonEmptyString(body, "email");
    const codeHash = readNonEmptyString(body, "codeHash");
    const grantTokenHash = readNonEmptyString(body, "grantTokenHash");
    if (!email || !codeHash || !grantTokenHash) {
      return badRequestResponse("Missing email, codeHash, or grantTokenHash.");
    }

    const result = await ctx.runMutation(
      internal.registration.verifyOtpChallenge,
      { email, codeHash, grantTokenHash },
    );
    return Response.json(result, { status: 200 });
  }),
});

http.route({
  path: "/internal/registration/complete",
  method: "POST",
  handler: httpAction(async (ctx, req) => {
    if (!isAuthorized(req)) return unauthorizedResponse();
    const body = await readJsonBody(req);
    if (!body) return badRequestResponse("Invalid JSON body.");

    const grantTokenHash = readNonEmptyString(body, "grantTokenHash");
    const teamName = readNonEmptyString(body, "teamName");
    const university = readNonEmptyString(body, "university");
    const country = readOptionalCountry(body);
    const sessionTokenHash = readNonEmptyString(body, "sessionTokenHash");
    const members = parseMembers(body.members);

    if (
      !grantTokenHash ||
      !teamName ||
      !university ||
      !sessionTokenHash ||
      !members
    ) {
      return badRequestResponse("Invalid registration payload.");
    }

    const candidateTeamCodes = generateCandidateTeamCodes(6);
    const result = await ctx.runMutation(
      internal.registration.completeRegistration,
      {
        grantTokenHash,
        teamName,
        university,
        ...(country ? { country } : {}),
        members,
        candidateTeamCodes,
        sessionTokenHash,
      },
    );
    return Response.json(result, { status: 200 });
  }),
});

http.route({
  path: "/internal/registration/login",
  method: "POST",
  handler: httpAction(async (ctx, req) => {
    if (!isAuthorized(req)) return unauthorizedResponse();
    const body = await readJsonBody(req);
    if (!body) return badRequestResponse("Invalid JSON body.");

    const leaderEmail = readNonEmptyString(body, "leaderEmail");
    const teamCode = readNonEmptyString(body, "teamCode");
    const sessionTokenHash = readNonEmptyString(body, "sessionTokenHash");
    if (!leaderEmail || !teamCode || !sessionTokenHash) {
      return badRequestResponse("Missing login fields.");
    }

    const result = await ctx.runMutation(
      internal.registration.loginWithTeamCode,
      { leaderEmail, teamCode, sessionTokenHash },
    );
    return Response.json(result, { status: 200 });
  }),
});

http.route({
  path: "/internal/registration/session",
  method: "POST",
  handler: httpAction(async (ctx, req) => {
    if (!isAuthorized(req)) return unauthorizedResponse();
    const body = await readJsonBody(req);
    if (!body) return badRequestResponse("Invalid JSON body.");

    const sessionTokenHash = readNonEmptyString(body, "sessionTokenHash");
    const grantTokenHash = readNonEmptyString(body, "grantTokenHash");
    const now = Date.now();

    if (sessionTokenHash) {
      const team = await ctx.runQuery(internal.registration.getTeamBySession, {
        tokenHash: sessionTokenHash,
        now,
      });
      if (team) {
        return Response.json(
          { authenticated: true, team, pendingVerifiedEmail: null },
          { status: 200 },
        );
      }
    }

    if (grantTokenHash) {
      const pending = await ctx.runQuery(
        internal.registration.getPendingVerification,
        { grantTokenHash, now },
      );
      if (pending) {
        return Response.json(
          {
            authenticated: false,
            team: null,
            pendingVerifiedEmail: pending.email,
          },
          { status: 200 },
        );
      }
    }

    return Response.json(
      { authenticated: false, team: null, pendingVerifiedEmail: null },
      { status: 200 },
    );
  }),
});

http.route({
  path: "/internal/registration/update",
  method: "POST",
  handler: httpAction(async (ctx, req) => {
    if (!isAuthorized(req)) return unauthorizedResponse();
    const body = await readJsonBody(req);
    if (!body) return badRequestResponse("Invalid JSON body.");

    const sessionTokenHash = readNonEmptyString(body, "sessionTokenHash");
    const teamName = readNonEmptyString(body, "teamName");
    const university = readNonEmptyString(body, "university");
    const members = parseMembers(body.members);

    if (!sessionTokenHash || !teamName || !university || !members) {
      return badRequestResponse("Invalid update payload.");
    }

    const result = await ctx.runMutation(
      internal.registration.updateTeamDetails,
      {
        tokenHash: sessionTokenHash,
        teamName,
        university,
        members,
      },
    );
    return Response.json(result, { status: 200 });
  }),
});

http.route({
  path: "/internal/registration/logout",
  method: "POST",
  handler: httpAction(async (ctx, req) => {
    if (!isAuthorized(req)) return unauthorizedResponse();
    const body = await readJsonBody(req);
    if (!body) return badRequestResponse("Invalid JSON body.");

    const sessionTokenHash = readNonEmptyString(body, "sessionTokenHash");
    if (sessionTokenHash) {
      await ctx.runMutation(internal.registration.revokeSession, {
        tokenHash: sessionTokenHash,
      });
    }
    return Response.json({ ok: true }, { status: 200 });
  }),
});

http.route({
  path: "/internal/registration/resend-confirmation",
  method: "POST",
  handler: httpAction(async (ctx, req) => {
    if (!isAuthorized(req)) return unauthorizedResponse();
    const body = await readJsonBody(req);
    if (!body) return badRequestResponse("Invalid JSON body.");

    const sessionTokenHash = readNonEmptyString(body, "sessionTokenHash");
    if (!sessionTokenHash) {
      return badRequestResponse("Missing sessionTokenHash.");
    }

    const result = await ctx.runMutation(
      internal.registration.checkResendConfirmationLimit,
      { tokenHash: sessionTokenHash },
    );
    return Response.json(result, { status: 200 });
  }),
});

export default http;
