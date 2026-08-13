import type { NextRequest } from "next/server";
const JSON_CONTENT_TYPE = "application/json";

export function getClientIp(req: NextRequest) {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export function acceptsJson(req: NextRequest) {
  return (req.headers.get("content-type") ?? "")
    .toLowerCase()
    .startsWith(JSON_CONTENT_TYPE);
}

export function bodyIsTooLarge(req: NextRequest, maxBytes: number) {
  const value = Number(req.headers.get("content-length"));
  return Number.isFinite(value) && value > maxBytes;
}

/** Reject browser cross-site POSTs while allowing same-origin and server clients. */
export function hasTrustedOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return true;

  try {
    const forwardedHost = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    const forwardedProto = req.headers.get("x-forwarded-proto") ?? req.nextUrl.protocol.replace(":", "");
    if (!forwardedHost) return false;
    return new URL(origin).origin === `${forwardedProto}://${forwardedHost}`;
  } catch {
    return false;
  }
}
