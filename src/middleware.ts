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
  return NextResponse.redirect(new URL(`/${matched}${pathname}`, req.url));
}

export const config = { matcher: ["/((?!_next|api|.*\\..*).*)"] };
