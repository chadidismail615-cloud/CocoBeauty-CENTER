type Bucket = { count: number; resetAt: number };

const memoryBuckets = new Map<string, Bucket>();

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfter: number;
  backend: "upstash" | "memory";
};

function memoryLimit(key: string, limit: number, windowSeconds: number): RateLimitResult {
  const now = Date.now();
  const current = memoryBuckets.get(key);
  const bucket = !current || current.resetAt <= now
    ? { count: 0, resetAt: now + windowSeconds * 1000 }
    : current;

  bucket.count += 1;
  memoryBuckets.set(key, bucket);
  if (memoryBuckets.size > 10_000) {
    memoryBuckets.forEach((value, bucketKey) => {
      if (value.resetAt <= now) memoryBuckets.delete(bucketKey);
    });
  }

  return {
    allowed: bucket.count <= limit,
    remaining: Math.max(0, limit - bucket.count),
    retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    backend: "memory",
  };
}

/**
 * Uses Upstash Redis when configured, so limits are shared across serverless
 * instances. Development and unconfigured deployments retain a bounded local
 * fallback instead of making the forms unavailable.
 */
export async function rateLimit(
  namespace: string,
  identifier: string,
  limit: number,
  windowSeconds: number
): Promise<RateLimitResult> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  const windowId = Math.floor(Date.now() / (windowSeconds * 1000));
  const key = `coco:${namespace}:${identifier}:${windowId}`;

  if (url && token) {
    try {
      const response = await fetch(`${url}/pipeline`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, String(windowSeconds + 1)],
        ]),
        cache: "no-store",
        signal: AbortSignal.timeout(2500),
      });
      if (!response.ok) throw new Error(`rate_limit_backend_${response.status}`);
      const results = (await response.json()) as Array<{ result?: number }>;
      const count = Number(results[0]?.result ?? limit + 1);
      return {
        allowed: count <= limit,
        remaining: Math.max(0, limit - count),
        retryAfter: windowSeconds,
        backend: "upstash",
      };
    } catch (error) {
      console.error("[rate-limit] distributed backend unavailable", {
        namespace,
        error: error instanceof Error ? error.message : "unknown",
      });
    }
  }

  return memoryLimit(key, limit, windowSeconds);
}
