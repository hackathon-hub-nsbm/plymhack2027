import { v } from "convex/values";
import type { Doc } from "./_generated/dataModel";
import { internalMutation, internalQuery } from "./_generated/server";
import { rateLimiter } from "./rateLimits";
import { countryCodeValidator, teamMemberValidator } from "./schema";

const OTP_TTL_MS = 15 * 60 * 1000;
const GRANT_TTL_MS = 30 * 60 * 1000;
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;

const publicTeamValidator = v.object({
  teamCode: v.string(),
  teamName: v.string(),
  university: v.string(),
  country: v.optional(countryCodeValidator),
  leaderEmail: v.string(),
  members: v.array(teamMemberValidator),
  createdAt: v.number(),
  updatedAt: v.number(),
});

function toPublicTeam(doc: Doc<"teams">) {
  return {
    teamCode: doc.teamCode,
    teamName: doc.teamName,
    university: doc.university,
    ...(doc.country ? { country: doc.country } : {}),
    leaderEmail: doc.leaderEmail,
    members: doc.members,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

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

function normalizeTeamNameKey(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, " ");
}

function validateRoster(
  members: Array<{
    role: "leader" | "member";
    name: string;
    email: string;
    whatsapp: string;
  }>,
  leaderEmail: string,
): string | null {
  if (members.length < 3 || members.length > 4) {
    return "A team must have 3 to 4 members.";
  }

  const leaders = members.filter((member) => member.role === "leader");
  if (leaders.length !== 1 || members[0]?.role !== "leader") {
    return "Member 1 must be the team leader.";
  }

  if (members[0].email.trim().toLowerCase() !== leaderEmail) {
    return "Team leader email must match the verified email.";
  }

  const seenEmails = new Set<string>();
  for (const member of members) {
    const normalizedEmail = member.email.trim().toLowerCase();
    if (seenEmails.has(normalizedEmail)) {
      return "Each team member must use a unique email address.";
    }
    seenEmails.add(normalizedEmail);
  }

  return null;
}

export const createOtpChallenge = internalMutation({
  args: {
    email: v.string(),
    codeHash: v.string(),
  },
  returns: v.union(
    v.object({
      ok: v.literal(true),
      verificationId: v.id("emailVerifications"),
      expiresAt: v.number(),
    }),
    v.object({
      ok: v.literal(false),
      code: v.union(v.literal("already_registered"), v.literal("rate_limited")),
      retryAfterMs: v.union(v.number(), v.null()),
    }),
  ),
  handler: async (ctx, args) => {
    const email = args.email.trim().toLowerCase();
    const existingTeam = await ctx.db
      .query("teams")
      .withIndex("by_leaderEmail", (q) => q.eq("leaderEmail", email))
      .unique();

    if (existingTeam) {
      return {
        ok: false as const,
        code: "already_registered" as const,
        retryAfterMs: null,
      };
    }

    const cooldown = await rateLimiter.limit(ctx, "otpRequestCooldown", {
      key: email,
    });
    if (!cooldown.ok) {
      return {
        ok: false as const,
        code: "rate_limited" as const,
        retryAfterMs: cooldown.retryAfter ?? 60_000,
      };
    }

    const hourly = await rateLimiter.limit(ctx, "otpRequestHourly", {
      key: email,
    });
    if (!hourly.ok) {
      await rateLimiter.credit(ctx, "otpRequestCooldown", { key: email });
      return {
        ok: false as const,
        code: "rate_limited" as const,
        retryAfterMs: hourly.retryAfter ?? 3_600_000,
      };
    }

    const staleRows = await ctx.db
      .query("emailVerifications")
      .withIndex("by_email", (q) => q.eq("email", email))
      .take(20);
    for (const row of staleRows) {
      await ctx.db.delete(row._id);
    }

    const now = Date.now();
    const expiresAt = now + OTP_TTL_MS;
    const verificationId = await ctx.db.insert("emailVerifications", {
      email,
      codeHash: args.codeHash,
      expiresAt,
      attempts: 0,
      grantTokenHash: null,
      grantExpiresAt: null,
      createdAt: now,
    });

    return {
      ok: true as const,
      verificationId,
      expiresAt,
    };
  },
});

export const rollbackOtpChallenge = internalMutation({
  args: {
    verificationId: v.id("emailVerifications"),
    email: v.string(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const email = args.email.trim().toLowerCase();
    const row = await ctx.db.get(args.verificationId);
    if (row && row.grantTokenHash === null) {
      await ctx.db.delete(row._id);
    }
    await rateLimiter.credit(ctx, "otpRequestCooldown", { key: email });
    await rateLimiter.credit(ctx, "otpRequestHourly", { key: email });
    return null;
  },
});

export const verifyOtpChallenge = internalMutation({
  args: {
    email: v.string(),
    codeHash: v.string(),
    grantTokenHash: v.string(),
  },
  returns: v.union(
    v.object({
      ok: v.literal(true),
      email: v.string(),
      grantExpiresAt: v.number(),
    }),
    v.object({
      ok: v.literal(false),
      code: v.union(
        v.literal("rate_limited"),
        v.literal("not_found"),
        v.literal("expired"),
        v.literal("too_many_attempts"),
        v.literal("invalid_code"),
      ),
      retryAfterMs: v.union(v.number(), v.null()),
      remainingAttempts: v.union(v.number(), v.null()),
    }),
  ),
  handler: async (ctx, args) => {
    const email = args.email.trim().toLowerCase();
    const limit = await rateLimiter.limit(ctx, "otpVerify", { key: email });
    if (!limit.ok) {
      return {
        ok: false as const,
        code: "rate_limited" as const,
        retryAfterMs: limit.retryAfter ?? 900_000,
        remainingAttempts: null,
      };
    }

    const row = await ctx.db
      .query("emailVerifications")
      .withIndex("by_email", (q) => q.eq("email", email))
      .order("desc")
      .first();

    if (!row) {
      return {
        ok: false as const,
        code: "not_found" as const,
        retryAfterMs: null,
        remainingAttempts: null,
      };
    }

    const now = Date.now();
    if (row.expiresAt < now) {
      await ctx.db.delete(row._id);
      return {
        ok: false as const,
        code: "expired" as const,
        retryAfterMs: null,
        remainingAttempts: null,
      };
    }

    if (row.attempts >= MAX_OTP_ATTEMPTS) {
      await ctx.db.delete(row._id);
      return {
        ok: false as const,
        code: "too_many_attempts" as const,
        retryAfterMs: null,
        remainingAttempts: 0,
      };
    }

    if (!constantTimeEqual(row.codeHash, args.codeHash)) {
      const nextAttempts = row.attempts + 1;
      if (nextAttempts >= MAX_OTP_ATTEMPTS) {
        await ctx.db.delete(row._id);
        return {
          ok: false as const,
          code: "too_many_attempts" as const,
          retryAfterMs: null,
          remainingAttempts: 0,
        };
      }
      await ctx.db.patch(row._id, { attempts: nextAttempts });
      return {
        ok: false as const,
        code: "invalid_code" as const,
        retryAfterMs: null,
        remainingAttempts: MAX_OTP_ATTEMPTS - nextAttempts,
      };
    }

    const grantExpiresAt = now + GRANT_TTL_MS;
    await ctx.db.patch(row._id, {
      grantTokenHash: args.grantTokenHash,
      grantExpiresAt,
      expiresAt: grantExpiresAt,
    });

    return {
      ok: true as const,
      email,
      grantExpiresAt,
    };
  },
});

export const getPendingVerification = internalQuery({
  args: {
    grantTokenHash: v.string(),
    now: v.number(),
  },
  returns: v.union(v.object({ email: v.string() }), v.null()),
  handler: async (ctx, args) => {
    const row = await ctx.db
      .query("emailVerifications")
      .withIndex("by_grantTokenHash", (q) =>
        q.eq("grantTokenHash", args.grantTokenHash),
      )
      .unique();

    if (!row || row.grantExpiresAt === null || row.grantExpiresAt < args.now) {
      return null;
    }

    const existingTeam = await ctx.db
      .query("teams")
      .withIndex("by_leaderEmail", (q) => q.eq("leaderEmail", row.email))
      .unique();
    if (existingTeam) {
      return null;
    }

    return { email: row.email };
  },
});

export const completeRegistration = internalMutation({
  args: {
    grantTokenHash: v.string(),
    teamName: v.string(),
    university: v.string(),
    country: v.optional(countryCodeValidator),
    members: v.array(teamMemberValidator),
    candidateTeamCodes: v.array(v.string()),
    sessionTokenHash: v.string(),
  },
  returns: v.union(
    v.object({
      ok: v.literal(true),
      team: publicTeamValidator,
    }),
    v.object({
      ok: v.literal(false),
      code: v.union(
        v.literal("invalid_grant"),
        v.literal("already_registered"),
        v.literal("team_name_taken"),
        v.literal("invalid_roster"),
        v.literal("code_collision"),
      ),
      message: v.string(),
    }),
  ),
  handler: async (ctx, args) => {
    const now = Date.now();
    const verification = await ctx.db
      .query("emailVerifications")
      .withIndex("by_grantTokenHash", (q) =>
        q.eq("grantTokenHash", args.grantTokenHash),
      )
      .unique();

    if (
      !verification ||
      verification.grantExpiresAt === null ||
      verification.grantExpiresAt < now
    ) {
      return {
        ok: false as const,
        code: "invalid_grant" as const,
        message: "Your email verification expired. Request a new code.",
      };
    }

    const leaderEmail = verification.email;
    const existingByEmail = await ctx.db
      .query("teams")
      .withIndex("by_leaderEmail", (q) => q.eq("leaderEmail", leaderEmail))
      .unique();
    if (existingByEmail) {
      return {
        ok: false as const,
        code: "already_registered" as const,
        message:
          "A team is already registered with this email. Use Team Login.",
      };
    }

    const teamName = args.teamName.trim();
    const teamNameLower = normalizeTeamNameKey(teamName);
    const existingByName = await ctx.db
      .query("teams")
      .withIndex("by_teamNameLower", (q) =>
        q.eq("teamNameLower", teamNameLower),
      )
      .unique();
    if (existingByName) {
      return {
        ok: false as const,
        code: "team_name_taken" as const,
        message: "That team name is already taken. Choose another name.",
      };
    }

    const normalizedMembers = args.members.map((member, index) => ({
      role: index === 0 ? ("leader" as const) : ("member" as const),
      name: member.name.trim(),
      email: index === 0 ? leaderEmail : member.email.trim().toLowerCase(),
      whatsapp: member.whatsapp.trim(),
    }));

    const rosterError = validateRoster(normalizedMembers, leaderEmail);
    if (rosterError) {
      return {
        ok: false as const,
        code: "invalid_roster" as const,
        message: rosterError,
      };
    }

    let selectedTeamCode: string | null = null;
    for (const candidate of args.candidateTeamCodes) {
      const normalizedCode = candidate.trim().toUpperCase();
      const collision = await ctx.db
        .query("teams")
        .withIndex("by_teamCode", (q) => q.eq("teamCode", normalizedCode))
        .unique();
      if (!collision) {
        selectedTeamCode = normalizedCode;
        break;
      }
    }

    if (!selectedTeamCode) {
      return {
        ok: false as const,
        code: "code_collision" as const,
        message: "Could not allocate a unique team code. Try again.",
      };
    }

    const teamId = await ctx.db.insert("teams", {
      teamCode: selectedTeamCode,
      teamName,
      teamNameLower,
      university: args.university.trim(),
      ...(args.country ? { country: args.country } : {}),
      leaderEmail,
      members: normalizedMembers,
      createdAt: now,
      updatedAt: now,
    });

    await ctx.db.delete(verification._id);

    await ctx.db.insert("teamSessions", {
      teamId,
      tokenHash: args.sessionTokenHash,
      createdAt: now,
      expiresAt: now + SESSION_TTL_MS,
    });

    const created = await ctx.db.get(teamId);
    if (!created) {
      throw new Error("Created team record could not be loaded.");
    }

    return {
      ok: true as const,
      team: toPublicTeam(created),
    };
  },
});

export const loginWithTeamCode = internalMutation({
  args: {
    leaderEmail: v.string(),
    teamCode: v.string(),
    sessionTokenHash: v.string(),
  },
  returns: v.union(
    v.object({
      ok: v.literal(true),
      team: publicTeamValidator,
    }),
    v.object({
      ok: v.literal(false),
      code: v.union(
        v.literal("rate_limited"),
        v.literal("invalid_credentials"),
      ),
      retryAfterMs: v.union(v.number(), v.null()),
    }),
  ),
  handler: async (ctx, args) => {
    const email = args.leaderEmail.trim().toLowerCase();
    const submittedCode = args.teamCode.trim().toUpperCase();

    const limit = await rateLimiter.limit(ctx, "teamLogin", { key: email });
    if (!limit.ok) {
      return {
        ok: false as const,
        code: "rate_limited" as const,
        retryAfterMs: limit.retryAfter ?? 900_000,
      };
    }

    const team = await ctx.db
      .query("teams")
      .withIndex("by_leaderEmail", (q) => q.eq("leaderEmail", email))
      .unique();

    if (!team || !constantTimeEqual(team.teamCode, submittedCode)) {
      return {
        ok: false as const,
        code: "invalid_credentials" as const,
        retryAfterMs: null,
      };
    }

    await rateLimiter.reset(ctx, "teamLogin", { key: email });

    const now = Date.now();
    await ctx.db.insert("teamSessions", {
      teamId: team._id,
      tokenHash: args.sessionTokenHash,
      createdAt: now,
      expiresAt: now + SESSION_TTL_MS,
    });

    return {
      ok: true as const,
      team: toPublicTeam(team),
    };
  },
});

export const getTeamBySession = internalQuery({
  args: {
    tokenHash: v.string(),
    now: v.number(),
  },
  returns: v.union(publicTeamValidator, v.null()),
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("teamSessions")
      .withIndex("by_tokenHash", (q) => q.eq("tokenHash", args.tokenHash))
      .unique();

    if (!session || session.expiresAt < args.now) {
      return null;
    }

    const team = await ctx.db.get(session.teamId);
    if (!team) {
      return null;
    }

    return toPublicTeam(team);
  },
});

export const updateTeamDetails = internalMutation({
  args: {
    tokenHash: v.string(),
    teamName: v.string(),
    university: v.string(),
    members: v.array(teamMemberValidator),
  },
  returns: v.union(
    v.object({
      ok: v.literal(true),
      team: publicTeamValidator,
    }),
    v.object({
      ok: v.literal(false),
      code: v.union(
        v.literal("unauthorized"),
        v.literal("team_name_taken"),
        v.literal("invalid_roster"),
      ),
      message: v.string(),
    }),
  ),
  handler: async (ctx, args) => {
    const now = Date.now();
    const session = await ctx.db
      .query("teamSessions")
      .withIndex("by_tokenHash", (q) => q.eq("tokenHash", args.tokenHash))
      .unique();

    if (!session || session.expiresAt < now) {
      return {
        ok: false as const,
        code: "unauthorized" as const,
        message: "Sign in again to update team details.",
      };
    }

    const team = await ctx.db.get(session.teamId);
    if (!team) {
      return {
        ok: false as const,
        code: "unauthorized" as const,
        message: "Team record was not found.",
      };
    }

    const teamName = args.teamName.trim();
    const teamNameLower = normalizeTeamNameKey(teamName);
    const nameMatch = await ctx.db
      .query("teams")
      .withIndex("by_teamNameLower", (q) =>
        q.eq("teamNameLower", teamNameLower),
      )
      .unique();
    if (nameMatch && nameMatch._id !== team._id) {
      return {
        ok: false as const,
        code: "team_name_taken" as const,
        message: "That team name is already taken. Choose another name.",
      };
    }

    const normalizedMembers = args.members.map((member, index) => ({
      role: index === 0 ? ("leader" as const) : ("member" as const),
      name: member.name.trim(),
      email: index === 0 ? team.leaderEmail : member.email.trim().toLowerCase(),
      whatsapp: member.whatsapp.trim(),
    }));

    const rosterError = validateRoster(normalizedMembers, team.leaderEmail);
    if (rosterError) {
      return {
        ok: false as const,
        code: "invalid_roster" as const,
        message: rosterError,
      };
    }

    await ctx.db.patch(team._id, {
      teamName,
      teamNameLower,
      university: args.university.trim(),
      members: normalizedMembers,
      updatedAt: now,
    });

    const updated = await ctx.db.get(team._id);
    if (!updated) {
      throw new Error("Updated team record could not be loaded.");
    }

    return {
      ok: true as const,
      team: toPublicTeam(updated),
    };
  },
});

export const revokeSession = internalMutation({
  args: {
    tokenHash: v.string(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("teamSessions")
      .withIndex("by_tokenHash", (q) => q.eq("tokenHash", args.tokenHash))
      .unique();
    if (session) {
      await ctx.db.delete(session._id);
    }
    return null;
  },
});

export const checkResendConfirmationLimit = internalMutation({
  args: {
    tokenHash: v.string(),
  },
  returns: v.union(
    v.object({
      ok: v.literal(true),
      team: publicTeamValidator,
    }),
    v.object({
      ok: v.literal(false),
      code: v.union(v.literal("unauthorized"), v.literal("rate_limited")),
      retryAfterMs: v.union(v.number(), v.null()),
    }),
  ),
  handler: async (ctx, args) => {
    const now = Date.now();
    const session = await ctx.db
      .query("teamSessions")
      .withIndex("by_tokenHash", (q) => q.eq("tokenHash", args.tokenHash))
      .unique();
    if (!session || session.expiresAt < now) {
      return {
        ok: false as const,
        code: "unauthorized" as const,
        retryAfterMs: null,
      };
    }

    const team = await ctx.db.get(session.teamId);
    if (!team) {
      return {
        ok: false as const,
        code: "unauthorized" as const,
        retryAfterMs: null,
      };
    }

    const limit = await rateLimiter.limit(ctx, "resendConfirmation", {
      key: String(team._id),
    });
    if (!limit.ok) {
      return {
        ok: false as const,
        code: "rate_limited" as const,
        retryAfterMs: limit.retryAfter ?? 3_600_000,
      };
    }

    return {
      ok: true as const,
      team: toPublicTeam(team),
    };
  },
});

export const cleanupExpiredAuthRecords = internalMutation({
  args: {},
  returns: v.object({
    deletedVerifications: v.number(),
    deletedSessions: v.number(),
  }),
  handler: async (ctx) => {
    const now = Date.now();
    const expiredVerifications = await ctx.db
      .query("emailVerifications")
      .withIndex("by_expiresAt", (q) => q.lt("expiresAt", now))
      .take(100);
    for (const row of expiredVerifications) {
      await ctx.db.delete(row._id);
    }

    const expiredSessions = await ctx.db
      .query("teamSessions")
      .withIndex("by_expiresAt", (q) => q.lt("expiresAt", now))
      .take(100);
    for (const row of expiredSessions) {
      await ctx.db.delete(row._id);
    }

    return {
      deletedVerifications: expiredVerifications.length,
      deletedSessions: expiredSessions.length,
    };
  },
});
