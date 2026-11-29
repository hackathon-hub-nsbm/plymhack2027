const LOOPS_TRANSACTIONAL_URL = "https://app.loops.so/api/v1/transactional";

type LoopsSendResult =
  | { ok: true }
  | { ok: false; unconfigured?: boolean; status: number; error: string };

async function sendLoopsTransactional(
  apiKey: string | undefined,
  transactionalId: string | undefined,
  email: string,
  dataVariables: Record<string, string>,
): Promise<LoopsSendResult> {
  if (!apiKey || !transactionalId) {
    return {
      ok: false,
      unconfigured: true,
      status: 503,
      error: "Email service is not configured yet.",
    };
  }

  let response: Response;
  try {
    response = await fetch(LOOPS_TRANSACTIONAL_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        transactionalId,
        email,
        addToAudience: false,
        dataVariables,
      }),
    });
  } catch {
    return {
      ok: false,
      status: 502,
      error: "Could not reach email provider. Try again shortly.",
    };
  }

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as {
      message?: string;
      error?: { message?: string };
    } | null;
    const message =
      body?.message ||
      body?.error?.message ||
      "Email provider rejected the delivery request.";
    return {
      ok: false,
      status: response.status === 429 ? 429 : 502,
      error: message,
    };
  }

  return { ok: true };
}

export async function sendOtpEmail(params: {
  apiKey: string | undefined;
  templateId: string | undefined;
  email: string;
  otpCode: string;
  expiresMinutes: number;
}): Promise<LoopsSendResult> {
  return await sendLoopsTransactional(
    params.apiKey,
    params.templateId,
    params.email,
    {
      otpCode: params.otpCode,
      expiresMinutes: String(params.expiresMinutes),
    },
  );
}

export async function sendRegistrationConfirmationEmail(params: {
  apiKey: string | undefined;
  templateId: string | undefined;
  email: string;
  leaderName: string;
  teamName: string;
  teamCode: string;
  devpostUrl: string;
}): Promise<LoopsSendResult> {
  return await sendLoopsTransactional(
    params.apiKey,
    params.templateId,
    params.email,
    {
      leaderName: params.leaderName,
      teamName: params.teamName,
      teamCode: params.teamCode,
      devpostUrl: params.devpostUrl,
    },
  );
}
