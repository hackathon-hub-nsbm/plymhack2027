import { sendRegistrationConfirmationEmail } from "@/lib/loops";
import { DEVPOST_SUBMISSION_URL, type PublicTeam } from "@/lib/registration";
import {
  callConvexBridge,
  clearSessionCookie,
  enforceAuthRateLimit,
  loadCloudflareEnv,
  readCookieValue,
  readServerEnv,
  retryAfterSeconds,
  SESSION_COOKIE,
  sha256Hex,
} from "@/lib/registration-server";

type ResendBridgeResponse =
  | { ok: true; team: PublicTeam }
  | {
      ok: false;
      code: "unauthorized" | "rate_limited";
      retryAfterMs: number | null;
    };

export async function POST(request: Request) {
  const cfEnv = await loadCloudflareEnv();
  const rateLimited = await enforceAuthRateLimit(
    request,
    cfEnv,
    "resend-confirmation",
  );
  if (rateLimited) {
    return rateLimited;
  }

  const rawSessionToken = await readCookieValue(SESSION_COOKIE);
  if (!rawSessionToken) {
    return Response.json(
      { error: "Sign in to resend your confirmation email." },
      { status: 401 },
    );
  }

  const sessionTokenHash = await sha256Hex(rawSessionToken);
  const bridgeResult = await callConvexBridge<ResendBridgeResponse>(
    "/internal/registration/resend-confirmation",
    { sessionTokenHash },
    cfEnv,
  );

  if (!bridgeResult.ok) {
    return Response.json(
      { error: bridgeResult.error },
      { status: bridgeResult.status },
    );
  }

  if (!bridgeResult.data.ok) {
    if (bridgeResult.data.code === "unauthorized") {
      await clearSessionCookie();
      return Response.json(
        { error: "Your session expired. Sign in again with your Team Code." },
        { status: 401 },
      );
    }

    const waitSeconds = retryAfterSeconds(bridgeResult.data.retryAfterMs);
    return Response.json(
      {
        error: `Confirmation email limit reached. Try again in ${waitSeconds} seconds.`,
        retryAfterSeconds: waitSeconds,
      },
      {
        status: 429,
        headers: { "Retry-After": String(waitSeconds) },
      },
    );
  }

  const team = bridgeResult.data.team;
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

  if (!emailResult.ok) {
    return Response.json(
      { error: emailResult.error },
      { status: emailResult.status },
    );
  }

  return Response.json({ ok: true });
}
