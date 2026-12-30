import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { resolveCountryFromHeader } from "@/lib/country";

export default async function RootRedirectPage() {
  const requestHeaders = await headers();
  const devOverride =
    process.env.NODE_ENV !== "production" ? process.env.DEV_COUNTRY : null;
  const country = resolveCountryFromHeader(
    requestHeaders.get("cf-ipcountry"),
    devOverride,
  );
  redirect(`/${country}`);
}
