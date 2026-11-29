import { HOUR, MINUTE, RateLimiter } from "@convex-dev/rate-limiter";
import { components } from "./_generated/api";

export const rateLimiter = new RateLimiter(components.rateLimiter, {
  otpRequestCooldown: {
    kind: "fixed window",
    rate: 1,
    period: MINUTE,
  },
  otpRequestHourly: {
    kind: "fixed window",
    rate: 5,
    period: HOUR,
  },
  otpVerify: {
    kind: "fixed window",
    rate: 6,
    period: 15 * MINUTE,
  },
  teamLogin: {
    kind: "fixed window",
    rate: 5,
    period: 15 * MINUTE,
  },
  resendConfirmation: {
    kind: "fixed window",
    rate: 3,
    period: HOUR,
  },
});
