import {
  DEVPOST_SUBMISSION_URL,
  isValidEmail,
  normalizeEmail,
  normalizeTeamCode,
  type PublicTeam,
} from "@/lib/registration";
import {
  callConvexBridge,
  clearRegistrationGrantCookie,
  enforceAuthRateLimit,
  generateRandomTokenHex,
  loadCloudflareEnv,
  retryAfterSeconds,
  setSessionCookie,
  sha256Hex,
} from "@/lib/registration-server";

type LoginBridgeResponse =
  | { ok: true; team: PublicTeam }
  | {
      ok: false;
      code: "rate_limited" | "invalid_credentials";
      retryAfterMs: number | null;
    };

export async function POST(request: Request) {
  const cfEnv = await loadCloudflareEnv();
  const rateLimited = await enforceAuthRateLimit(request, cfEnv, "login");
  if (rateLimited) {
    return rateLimited;
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const record =
    body && typeof body === "object" ? (body as Record<string, unknown>) : null;
  const rawEmail = record?.leaderEmail;
  const rawCode = record?.teamCode;

  if (typeof rawEmail !== "string" || !isValidEmail(rawEmail)) {
    return Response.json(
      { error: "Enter a valid team leader email address." },
      { status: 400 },
    );
  }

  if (typeof rawCode !== "string" || rawCode.trim().length < 4) {
    return Response.json(
      { error: "Enter your official Team Code." },
      { status: 400 },
    );
  }

  const leaderEmail = normalizeEmail(rawEmail);
  const teamCode = normalizeTeamCode(rawCode);
  const rawSessionToken = generateRandomTokenHex(32);
  const sessionTokenHash = await sha256Hex(rawSessionToken);

  const bridgeResult = await callConvexBridge<LoginBridgeResponse>(
    "/internal/registration/login",
    { leaderEmail, teamCode, sessionTokenHash },
    cfEnv,
  );

  if (!bridgeResult.ok) {
    return Response.json(
      { error: bridgeResult.error },
      { status: bridgeResult.status },
    );
  }

  if (!bridgeResult.data.ok) {
    if (bridgeResult.data.code === "rate_limited") {
      const waitSeconds = retryAfterSeconds(bridgeResult.data.retryAfterMs);
      return Response.json(
        {
          error: `Too many login attempts for this email. Try again in ${waitSeconds} seconds.`,
          retryAfterSeconds: waitSeconds,
        },
        {
          status: 429,
          headers: { "Retry-After": String(waitSeconds) },
        },
      );
    }

    return Response.json(
      { error: "Invalid team email or Team Code." },
      { status: 401 },
    );
  }

  await clearRegistrationGrantCookie();
  await setSessionCookie(request, rawSessionToken);

  return Response.json({
    ok: true,
    team: bridgeResult.data.team,
    devpostUrl: DEVPOST_SUBMISSION_URL,
  });
}
