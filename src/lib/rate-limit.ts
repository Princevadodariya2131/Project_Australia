/**
 * Small in-memory rate limiter for public form endpoints.
 *
 * This protects a single server instance. On serverless platforms each
 * instance keeps its own counters, so it is a spam speed bump rather than a
 * durable quota — pair it with the honeypot and timing checks in the routes.
 */

type Bucket = {
  hits: number[];
};

const buckets = new Map<string, Bucket>();
const MAX_BUCKETS = 5_000;

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip") ?? "unknown";
}

export function rateLimit(
  key: string,
  limit = 5,
  windowMs = 10 * 60 * 1000,
): { ok: boolean; retryAfter: number } {
  const now = Date.now();
  const bucket = buckets.get(key) ?? { hits: [] };
  const recent = bucket.hits.filter((timestamp) => now - timestamp < windowMs);

  if (recent.length >= limit) {
    buckets.set(key, { hits: recent });
    const oldest = recent[0] ?? now;
    return {
      ok: false,
      retryAfter: Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000)),
    };
  }

  recent.push(now);
  buckets.set(key, { hits: recent });

  if (buckets.size > MAX_BUCKETS) {
    for (const [entryKey, entry] of buckets) {
      if (entry.hits.every((timestamp) => now - timestamp >= windowMs)) {
        buckets.delete(entryKey);
      }
    }
  }

  return { ok: true, retryAfter: 0 };
}
