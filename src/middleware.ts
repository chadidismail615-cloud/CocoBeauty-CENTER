import { NextRequest, NextResponse } from "next/server";

const LOCALES = ["fr", "en", "ar"];
const DEFAULT = "fr";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".") ||
    LOCALES.some((l) => pathname.startsWith(`/${l}`))
  ) return NextResponse.next();

  const accept = req.headers.get("accept-language") ?? "";
  const matched = LOCALES.find((l) => accept.toLowerCase().startsWith(l)) ?? DEFAULT;
  // 308 (permanent) rather than the default 307: the un-prefixed path is never a real
  // destination, so search engines should consolidate equity onto the locale URL.
  return NextResponse.redirect(new URL(`/${matched}${pathname}`, req.url), 308);
}

export const config = { matcher: ["/((?!_next|api|.*\\..*).*)"] };
