import {
  callConvexBridge,
  clearRegistrationGrantCookie,
  clearSessionCookie,
  loadCloudflareEnv,
  readCookieValue,
  SESSION_COOKIE,
  sha256Hex,
} from "@/lib/registration-server";

export async function POST() {
  const rawSessionToken = await readCookieValue(SESSION_COOKIE);
  if (rawSessionToken) {
    const cfEnv = await loadCloudflareEnv();
    const sessionTokenHash = await sha256Hex(rawSessionToken);
    await callConvexBridge(
      "/internal/registration/logout",
      { sessionTokenHash },
      cfEnv,
    );
  }

  await clearSessionCookie();
  await clearRegistrationGrantCookie();

  return Response.json({ ok: true });
}
