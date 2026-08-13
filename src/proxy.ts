import { NextRequest, NextResponse } from "next/server";

const LOCALES = ["fr", "en", "ar"];
const DEFAULT = "fr";

function preferredLocale(header: string) {
  const preferences = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = Number(params.find((p) => p.trim().startsWith("q="))?.split("=")[1] ?? 1);
      return { locale: tag.split("-")[0], q: Number.isFinite(q) ? q : 0 };
    })
    .sort((a, b) => b.q - a.q);
  return preferences.find((item) => LOCALES.includes(item.locale))?.locale ?? DEFAULT;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".") ||
    LOCALES.some((l) => pathname.startsWith(`/${l}`))
  ) return NextResponse.next();

  const accept = req.headers.get("accept-language") ?? "";
  const matched = preferredLocale(accept);
  // 308 (permanent) rather than the default 307: the un-prefixed path is never a real
  // destination, so search engines should consolidate equity onto the locale URL.
  return NextResponse.redirect(new URL(`/${matched}${pathname}`, req.url), 308);
}

export const config = { matcher: ["/((?!_next|api|.*\\..*).*)"] };
