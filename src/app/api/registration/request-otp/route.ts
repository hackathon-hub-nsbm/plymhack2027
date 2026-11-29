import { sendOtpEmail } from "@/lib/loops";
import {
  isValidEmail,
  normalizeEmail,
  OTP_EXPIRES_MINUTES,
} from "@/lib/registration";
import {
  callConvexBridge,
  enforceAuthRateLimit,
  generateOtpCode,
  getBridgeConfig,
  hashOtpCode,
  loadCloudflareEnv,
  readServerEnv,
  retryAfterSeconds,
} from "@/lib/registration-server";

type RequestOtpBridgeResponse =
  | { ok: true; verificationId: string; expiresAt: number }
  | {
      ok: false;
      code: "already_registered" | "rate_limited";
      retryAfterMs: number | null;
    };

export async function POST(request: Request) {
  const cfEnv = await loadCloudflareEnv();
  const rateLimited = await enforceAuthRateLimit(request, cfEnv, "otp-request");
  if (rateLimited) {
    return rateLimited;
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const rawEmail =
    body && typeof body === "object" && "email" in body
      ? (body as { email?: unknown }).email
      : null;

  if (typeof rawEmail !== "string" || !isValidEmail(rawEmail)) {
    return Response.json(
      { error: "Enter a valid university email address." },
      { status: 400 },
    );
  }

  const email = normalizeEmail(rawEmail);
  const bridgeConfig = getBridgeConfig(cfEnv);
  const loopsApiKey = readServerEnv("LOOPS_API_KEY", cfEnv);
  const loopsTemplateId = readServerEnv("LOOPS_OTP_TEMPLATE_ID", cfEnv);

  if (!bridgeConfig || !loopsApiKey || !loopsTemplateId) {
    return Response.json(
      { error: "Email verification service is not configured yet." },
      { status: 503 },
    );
  }

  const otpCode = generateOtpCode();
  const codeHash = await hashOtpCode(bridgeConfig.bridgeSecret, email, otpCode);

  const bridgeResult = await callConvexBridge<RequestOtpBridgeResponse>(
    "/internal/registration/request-otp",
    { email, codeHash },
    cfEnv,
  );

  if (!bridgeResult.ok) {
    return Response.json(
      { error: bridgeResult.error },
      { status: bridgeResult.status },
    );
  }

  if (!bridgeResult.data.ok) {
    if (bridgeResult.data.code === "already_registered") {
      return Response.json(
        {
          error:
            "A squad is already registered with this email. Switch to Team Login and sign in with your Team Code.",
          code: "already_registered",
        },
        { status: 409 },
      );
    }

    const waitSeconds = retryAfterSeconds(bridgeResult.data.retryAfterMs);
    return Response.json(
      {
        error: `Please wait ${waitSeconds} seconds before requesting another verification code.`,
        retryAfterSeconds: waitSeconds,
      },
      {
        status: 429,
        headers: { "Retry-After": String(waitSeconds) },
      },
    );
  }

  const emailResult = await sendOtpEmail({
    apiKey: loopsApiKey,
    templateId: loopsTemplateId,
    email,
    otpCode,
    expiresMinutes: OTP_EXPIRES_MINUTES,
  });

  if (!emailResult.ok) {
    await callConvexBridge(
      "/internal/registration/rollback-otp",
      {
        verificationId: bridgeResult.data.verificationId,
        email,
      },
      cfEnv,
    );
    return Response.json(
      { error: emailResult.error },
      { status: emailResult.status },
    );
  }

  return Response.json({
    ok: true,
    email,
    expiresMinutes: OTP_EXPIRES_MINUTES,
    cooldownSeconds: 60,
  });
}
