import { getCloudflareContext } from "@opennextjs/cloudflare";
import { cookies } from "next/headers";

export const REG_GRANT_COOKIE = "plymhack_reg_grant";
export const SESSION_COOKIE = "plymhack_session";

const GRANT_MAX_AGE_SECONDS = 30 * 60;
const SESSION_MAX_AGE_SECONDS = 30 * 24 * 60 * 60;
const EDGE_RATE_LIMIT_PERIOD_SECONDS = 60;

export async function loadCloudflareEnv(): Promise<CloudflareEnv | null> {
  try {
    const context = await getCloudflareContext({ async: true });
    return context.env;
  } catch {
    return null;
  }
}

export function readServerEnv(
  name: string,
  cfEnv: CloudflareEnv | null,
): string | undefined {
  const fromProcess = process.env[name];
  if (fromProcess && fromProcess.length > 0) {
    return fromProcess;
  }
  const envRecord = cfEnv as Record<string, unknown> | null;
  const fromCf = envRecord?.[name];
  return typeof fromCf === "string" && fromCf.length > 0 ? fromCf : undefined;
}

export function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) {
    return cfIp;
  }
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) {
      return first;
    }
  }
  return "unknown";
}

export async function enforceAuthRateLimit(
  request: Request,
  cfEnv: CloudflareEnv | null,
  scope: string,
): Promise<Response | null> {
  if (!cfEnv?.AUTH_RATE_LIMITER) {
    return null;
  }
  const key = `${scope}:${getClientIp(request)}`;
  const { success } = await cfEnv.AUTH_RATE_LIMITER.limit({ key });
  if (!success) {
    return Response.json(
      { error: "Too many attempts. Wait a minute and try again." },
      {
        status: 429,
        headers: {
          "Retry-After": String(EDGE_RATE_LIMIT_PERIOD_SECONDS),
        },
      },
    );
  }
  return null;
}

function bytesToHex(bytes: Uint8Array): string {
  let hex = "";
  for (const byte of bytes) {
    hex += byte.toString(16).padStart(2, "0");
  }
  return hex;
}

export async function sha256Hex(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return bytesToHex(new Uint8Array(digest));
}

export async function hmacSha256Hex(
  secret: string,
  message: string,
): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(message),
  );
  return bytesToHex(new Uint8Array(signature));
}

export async function hashOtpCode(
  bridgeSecret: string,
  email: string,
  otpCode: string,
): Promise<string> {
  return await hmacSha256Hex(bridgeSecret, `otp:${email}:${otpCode}`);
}

export function generateOtpCode(): string {
  const maxUnbiased = Math.floor(0x100000000 / 1_000_000) * 1_000_000;
  const buf = new Uint32Array(1);
  while (true) {
    crypto.getRandomValues(buf);
    if (buf[0] < maxUnbiased) {
      return String(buf[0] % 1_000_000).padStart(6, "0");
    }
  }
}

export function generateRandomTokenHex(byteLength = 32): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return bytesToHex(bytes);
}

export function isSecureRequest(request: Request): boolean {
  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (forwardedProto) {
    return forwardedProto.split(",")[0]?.trim() === "https";
  }
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
}

export async function setRegistrationGrantCookie(
  request: Request,
  rawToken: string,
): Promise<void> {
  const store = await cookies();
  store.set(REG_GRANT_COOKIE, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: isSecureRequest(request),
    path: "/",
    maxAge: GRANT_MAX_AGE_SECONDS,
  });
}

export async function setSessionCookie(
  request: Request,
  rawToken: string,
): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: isSecureRequest(request),
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function clearRegistrationGrantCookie(): Promise<void> {
  const store = await cookies();
  store.delete(REG_GRANT_COOKIE);
}

export async function clearSessionCookie(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

export async function readCookieValue(name: string): Promise<string | null> {
  const store = await cookies();
  const value = store.get(name)?.value?.trim();
  return value && value.length > 0 ? value : null;
}

export function getBridgeConfig(cfEnv: CloudflareEnv | null): {
  siteUrl: string;
  bridgeSecret: string;
} | null {
  const siteUrl = readServerEnv("NEXT_PUBLIC_CONVEX_SITE_URL", cfEnv)?.replace(
    /\/+$/,
    "",
  );
  const bridgeSecret = readServerEnv("REGISTRATION_BRIDGE_SECRET", cfEnv);
  if (!siteUrl || !bridgeSecret) {
    return null;
  }
  return { siteUrl, bridgeSecret };
}

export async function callConvexBridge<T>(
  path: string,
  payload: Record<string, unknown>,
  cfEnv: CloudflareEnv | null,
): Promise<
  { ok: true; data: T } | { ok: false; status: number; error: string }
> {
  const config = getBridgeConfig(cfEnv);
  if (!config) {
    return {
      ok: false,
      status: 503,
      error: "Registration service is not configured yet.",
    };
  }

  let response: Response;
  try {
    response = await fetch(`${config.siteUrl}${path}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.bridgeSecret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    return {
      ok: false,
      status: 502,
      error: "Could not reach registration backend. Try again shortly.",
    };
  }

  const data = (await response.json().catch(() => null)) as
    | (T & { error?: string })
    | null;

  if (!response.ok || !data) {
    return {
      ok: false,
      status: response.status >= 500 ? 502 : response.status,
      error: data?.error || "Registration backend rejected the request.",
    };
  }

  return { ok: true, data };
}

export function retryAfterSeconds(retryAfterMs: number | null): number {
  if (!retryAfterMs || retryAfterMs <= 0) {
    return 60;
  }
  return Math.max(1, Math.ceil(retryAfterMs / 1000));
}
