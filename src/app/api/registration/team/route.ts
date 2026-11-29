import { type PublicTeam, validateTeamPayload } from "@/lib/registration";
import {
  callConvexBridge,
  clearSessionCookie,
  enforceAuthRateLimit,
  loadCloudflareEnv,
  readCookieValue,
  SESSION_COOKIE,
  sha256Hex,
} from "@/lib/registration-server";

type SessionBridgeResponse = {
  authenticated: boolean;
  team: PublicTeam | null;
  pendingVerifiedEmail: string | null;
};

type UpdateBridgeResponse =
  | { ok: true; team: PublicTeam }
  | {
      ok: false;
      code: "unauthorized" | "team_name_taken" | "invalid_roster";
      message: string;
    };

export async function PATCH(request: Request) {
  const cfEnv = await loadCloudflareEnv();
  const rateLimited = await enforceAuthRateLimit(request, cfEnv, "team-update");
  if (rateLimited) {
    return rateLimited;
  }

  const rawSessionToken = await readCookieValue(SESSION_COOKIE);
  if (!rawSessionToken) {
    return Response.json(
      { error: "Sign in to update squad details." },
      { status: 401 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const sessionTokenHash = await sha256Hex(rawSessionToken);
  const current = await callConvexBridge<SessionBridgeResponse>(
    "/internal/registration/session",
    { sessionTokenHash },
    cfEnv,
  );

  if (!current.ok) {
    return Response.json({ error: current.error }, { status: current.status });
  }

  if (!current.data.authenticated || !current.data.team) {
    await clearSessionCookie();
    return Response.json(
      { error: "Your session expired. Sign in again with your Team Code." },
      { status: 401 },
    );
  }

  const validated = validateTeamPayload(body, current.data.team.leaderEmail);
  if (!validated.ok) {
    return Response.json({ error: validated.error }, { status: 400 });
  }

  const updated = await callConvexBridge<UpdateBridgeResponse>(
    "/internal/registration/update",
    {
      sessionTokenHash,
      teamName: validated.data.teamName,
      university: validated.data.university,
      members: validated.data.members,
    },
    cfEnv,
  );

  if (!updated.ok) {
    return Response.json({ error: updated.error }, { status: updated.status });
  }

  if (!updated.data.ok) {
    if (updated.data.code === "unauthorized") {
      await clearSessionCookie();
      return Response.json({ error: updated.data.message }, { status: 401 });
    }
    const status = updated.data.code === "team_name_taken" ? 409 : 400;
    return Response.json({ error: updated.data.message }, { status });
  }

  return Response.json({
    ok: true,
    team: updated.data.team,
  });
}
