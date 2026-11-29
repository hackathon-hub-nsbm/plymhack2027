import {
  isValidEmail,
  isValidOtpCode,
  normalizeEmail,
} from "@/lib/registration";
import {
  callConvexBridge,
  enforceAuthRateLimit,
  generateRandomTokenHex,
  getBridgeConfig,
  hashOtpCode,
  loadCloudflareEnv,
  retryAfterSeconds,
  setRegistrationGrantCookie,
  sha256Hex,
} from "@/lib/registration-server";

type VerifyOtpBridgeResponse =
  | { ok: true; email: string; grantExpiresAt: number }
  | {
      ok: false;
      code:
        | "rate_limited"
        | "not_found"
        | "expired"
        | "too_many_attempts"
        | "invalid_code";
      retryAfterMs: number | null;
      remainingAttempts: number | null;
    };

export async function POST(request: Request) {
  const cfEnv = await loadCloudflareEnv();
  const rateLimited = await enforceAuthRateLimit(request, cfEnv, "otp-verify");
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
  const rawEmail = record?.email;
  const rawOtp = record?.otpCode;

  if (typeof rawEmail !== "string" || !isValidEmail(rawEmail)) {
    return Response.json(
      { error: "Enter a valid university email address." },
      { status: 400 },
    );
  }

  if (typeof rawOtp !== "string" || !isValidOtpCode(rawOtp)) {
    return Response.json(
      { error: "Enter the 6-digit verification code from your email." },
      { status: 400 },
    );
  }

  const bridgeConfig = getBridgeConfig(cfEnv);
  if (!bridgeConfig) {
    return Response.json(
      { error: "Registration service is not configured yet." },
      { status: 503 },
    );
  }

  const email = normalizeEmail(rawEmail);
  const otpCode = rawOtp.trim();
  const codeHash = await hashOtpCode(bridgeConfig.bridgeSecret, email, otpCode);
  const rawGrantToken = generateRandomTokenHex(32);
  const grantTokenHash = await sha256Hex(rawGrantToken);

  const bridgeResult = await callConvexBridge<VerifyOtpBridgeResponse>(
    "/internal/registration/verify-otp",
    { email, codeHash, grantTokenHash },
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
          error: `Too many verification attempts. Try again in ${waitSeconds} seconds.`,
          retryAfterSeconds: waitSeconds,
        },
        {
          status: 429,
          headers: { "Retry-After": String(waitSeconds) },
        },
      );
    }

    if (bridgeResult.data.code === "expired") {
      return Response.json(
        { error: "This verification code has expired. Request a new code." },
        { status: 400 },
      );
    }

    if (bridgeResult.data.code === "too_many_attempts") {
      return Response.json(
        {
          error:
            "Too many incorrect attempts for this code. Request a new verification code.",
        },
        { status: 400 },
      );
    }

    if (bridgeResult.data.code === "invalid_code") {
      const remaining = bridgeResult.data.remainingAttempts;
      return Response.json(
        {
          error:
            remaining && remaining > 0
              ? `Incorrect verification code. ${remaining} attempt${remaining === 1 ? "" : "s"} remaining.`
              : "Incorrect verification code.",
        },
        { status: 400 },
      );
    }

    return Response.json(
      { error: "No active verification code found. Request a new code." },
      { status: 400 },
    );
  }

  await setRegistrationGrantCookie(request, rawGrantToken);
  return Response.json({
    ok: true,
    verifiedEmail: bridgeResult.data.email,
  });
}
