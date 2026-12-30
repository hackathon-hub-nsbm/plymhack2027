import { resolveCountryFromHeader } from "@/lib/country";
import { sendRegistrationConfirmationEmail } from "@/lib/loops";
import {
  DEVPOST_SUBMISSION_URL,
  type PublicTeam,
  validateTeamPayload,
} from "@/lib/registration";
import {
  callConvexBridge,
  clearRegistrationGrantCookie,
  enforceAuthRateLimit,
  generateRandomTokenHex,
  loadCloudflareEnv,
  REG_GRANT_COOKIE,
  readCookieValue,
  readServerEnv,
  setSessionCookie,
  sha256Hex,
} from "@/lib/registration-server";

type SessionLookupResponse = {
  authenticated: boolean;
  team: PublicTeam | null;
  pendingVerifiedEmail: string | null;
};

type CompleteBridgeResponse =
  | { ok: true; team: PublicTeam }
  | {
      ok: false;
      code:
        | "invalid_grant"
        | "already_registered"
        | "team_name_taken"
        | "invalid_roster"
        | "code_collision";
      message: string;
    };

export async function POST(request: Request) {
  const cfEnv = await loadCloudflareEnv();
  const rateLimited = await enforceAuthRateLimit(request, cfEnv, "complete");
  if (rateLimited) {
    return rateLimited;
  }

  const rawGrantToken = await readCookieValue(REG_GRANT_COOKIE);
  if (!rawGrantToken) {
    return Response.json(
      {
        error: "Verify your team leader email before submitting team details.",
      },
      { status: 401 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const grantTokenHash = await sha256Hex(rawGrantToken);
  const lookup = await callConvexBridge<SessionLookupResponse>(
    "/internal/registration/session",
    { grantTokenHash },
    cfEnv,
  );

  if (!lookup.ok) {
    return Response.json({ error: lookup.error }, { status: lookup.status });
  }

  if (!lookup.data.pendingVerifiedEmail) {
    await clearRegistrationGrantCookie();
    return Response.json(
      { error: "Your email verification expired. Request a new code." },
      { status: 401 },
    );
  }

  const validated = validateTeamPayload(body, lookup.data.pendingVerifiedEmail);
  if (!validated.ok) {
    return Response.json({ error: validated.error }, { status: 400 });
  }

  const rawSessionToken = generateRandomTokenHex(32);
  const sessionTokenHash = await sha256Hex(rawSessionToken);

  const resolvedCountry =
    validated.data.country ??
    resolveCountryFromHeader(request.headers.get("cf-ipcountry"));

  const completeResult = await callConvexBridge<CompleteBridgeResponse>(
    "/internal/registration/complete",
    {
      grantTokenHash,
      teamName: validated.data.teamName,
      university: validated.data.university,
      country: resolvedCountry,
      members: validated.data.members,
      sessionTokenHash,
    },
    cfEnv,
  );

  if (!completeResult.ok) {
    return Response.json(
      { error: completeResult.error },
      { status: completeResult.status },
    );
  }

  if (!completeResult.data.ok) {
    if (completeResult.data.code === "invalid_grant") {
      await clearRegistrationGrantCookie();
      return Response.json(
        { error: completeResult.data.message },
        { status: 401 },
      );
    }
    const status =
      completeResult.data.code === "already_registered" ||
      completeResult.data.code === "team_name_taken"
        ? 409
        : 400;
    return Response.json({ error: completeResult.data.message }, { status });
  }

  await clearRegistrationGrantCookie();
  await setSessionCookie(request, rawSessionToken);

  const team = completeResult.data.team;
  const leaderName = team.members[0]?.name || team.teamName;

  const emailResult = await sendRegistrationConfirmationEmail({
    apiKey: readServerEnv("LOOPS_API_KEY", cfEnv),
    templateId: readServerEnv("LOOPS_CONFIRMATION_TEMPLATE_ID", cfEnv),
    email: team.leaderEmail,
    leaderName,
    teamName: team.teamName,
    teamCode: team.teamCode,
    devpostUrl: DEVPOST_SUBMISSION_URL,
  });

  return Response.json({
    ok: true,
    team,
    devpostUrl: DEVPOST_SUBMISSION_URL,
    emailSent: emailResult.ok,
  });
}
