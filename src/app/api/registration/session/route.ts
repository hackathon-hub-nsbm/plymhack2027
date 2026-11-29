import { DEVPOST_SUBMISSION_URL, type PublicTeam } from "@/lib/registration";
import {
  callConvexBridge,
  clearRegistrationGrantCookie,
  clearSessionCookie,
  loadCloudflareEnv,
  REG_GRANT_COOKIE,
  readCookieValue,
  SESSION_COOKIE,
  sha256Hex,
} from "@/lib/registration-server";

type SessionBridgeResponse = {
  authenticated: boolean;
  team: PublicTeam | null;
  pendingVerifiedEmail: string | null;
};

export async function GET() {
  const rawSessionToken = await readCookieValue(SESSION_COOKIE);
  const rawGrantToken = await readCookieValue(REG_GRANT_COOKIE);

  if (!rawSessionToken && !rawGrantToken) {
    return Response.json({
      authenticated: false,
      team: null,
      pendingVerifiedEmail: null,
      devpostUrl: null,
    });
  }

  const cfEnv = await loadCloudflareEnv();
  const payload: Record<string, string> = {};
  if (rawSessionToken) {
    payload.sessionTokenHash = await sha256Hex(rawSessionToken);
  }
  if (rawGrantToken) {
    payload.grantTokenHash = await sha256Hex(rawGrantToken);
  }

  const bridgeResult = await callConvexBridge<SessionBridgeResponse>(
    "/internal/registration/session",
    payload,
    cfEnv,
  );

  if (!bridgeResult.ok) {
    return Response.json(
      {
        authenticated: false,
        team: null,
        pendingVerifiedEmail: null,
        devpostUrl: null,
      },
      { status: 200 },
    );
  }

  if (bridgeResult.data.authenticated && bridgeResult.data.team) {
    return Response.json({
      authenticated: true,
      team: bridgeResult.data.team,
      pendingVerifiedEmail: null,
      devpostUrl: DEVPOST_SUBMISSION_URL,
    });
  }

  if (rawSessionToken) {
    await clearSessionCookie();
  }
  if (rawGrantToken && !bridgeResult.data.pendingVerifiedEmail) {
    await clearRegistrationGrantCookie();
  }

  return Response.json({
    authenticated: false,
    team: null,
    pendingVerifiedEmail: bridgeResult.data.pendingVerifiedEmail,
    devpostUrl: null,
  });
}
