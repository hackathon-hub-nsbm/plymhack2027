import { type NextRequest, NextResponse } from "next/server";
import { resolveCountryFromHeader } from "@/lib/country";

export function proxy(request: NextRequest) {
  const devOverride =
    process.env.NODE_ENV !== "production"
      ? (request.nextUrl.searchParams.get("country") ?? process.env.DEV_COUNTRY)
      : null;

  const country = resolveCountryFromHeader(
    request.headers.get("cf-ipcountry"),
    devOverride,
  );

  const destination = new URL(`/${country}`, request.url);
  return NextResponse.redirect(destination, 307);
}

export const config = {
  matcher: ["/"],
};
