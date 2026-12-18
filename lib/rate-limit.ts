// Simple in-memory fixed-window rate limiter for edge/server routes.
// Prevents spam on message sending, reactions, and public username lookups.
//
// Note: state lives in one server process, so on multi-instance hosting the
// effective limit is per instance. It is a spam brake, not a hard quota.

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const cache = new Map<string, RateLimitEntry>();

// Hard cap so a flood of distinct identifiers (e.g. many source IPs) cannot
// grow this map without bound between cleanups.
const MAX_ENTRIES = 10_000;

function pruneExpired(now: number): void {
  for (const [key, entry] of cache.entries()) {
    if (now > entry.resetTime) {
      cache.delete(key);
    }
  }
}

// Clean expired entries every 5 minutes
if (typeof setInterval !== 'undefined') {
  const timer = setInterval(() => pruneExpired(Date.now()), 5 * 60 * 1000);
  // Do not keep a Node.js process alive just for this cleanup timer.
  if (typeof timer === 'object' && typeof timer.unref === 'function') {
    timer.unref();
  }
}

export interface RateLimitOptions {
  limit?: number; // max requests per window
  windowMs?: number; // window size in milliseconds
}

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  /** Unix epoch seconds when the current window resets. */
  reset: number;
  /**
   * Seconds the caller should wait before retrying (0 when allowed).
   * This is the value for the HTTP `Retry-After` header, which takes a
   * delay in seconds, not an epoch timestamp.
   */
  retryAfterSeconds: number;
}

function positiveInt(value: number | undefined, fallback: number): number {
  if (value === undefined || !Number.isFinite(value) || value < 1) {
    return fallback;
  }
  return Math.floor(value);
}

export function checkRateLimit(
  identifier: string,
  options: RateLimitOptions = {}
): RateLimitResult {
  const limit = positiveInt(options.limit, 10);
  const windowMs = positiveInt(options.windowMs, 60 * 1000); // default 1 minute
  const now = Date.now();

  // Include the budget in the key: the same identifier checked with two
  // different limit/window pairs must not share one counter, otherwise the
  // stricter check would consume (or be blocked by) the looser one.
  const key = `${identifier}|${limit}|${windowMs}`;
  const entry = cache.get(key);

  if (!entry || now > entry.resetTime) {
    if (!entry && cache.size >= MAX_ENTRIES) {
      pruneExpired(now);
      // Still full of live entries: evict the oldest inserted ones so the
      // new identifier can be tracked instead of growing without bound.
      while (cache.size >= MAX_ENTRIES) {
        const oldest = cache.keys().next().value;
        if (oldest === undefined) break;
        cache.delete(oldest);
      }
    }
    cache.set(key, {
      count: 1,
      resetTime: now + windowMs,
    });
    return {
      success: true,
      limit,
      remaining: limit - 1,
      reset: Math.ceil((now + windowMs) / 1000),
      retryAfterSeconds: 0,
    };
  }

  if (entry.count >= limit) {
    return {
      success: false,
      limit,
      remaining: 0,
      reset: Math.ceil(entry.resetTime / 1000),
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetTime - now) / 1000)),
    };
  }

  entry.count += 1;
  return {
    success: true,
    limit,
    remaining: limit - entry.count,
    reset: Math.ceil(entry.resetTime / 1000),
    retryAfterSeconds: 0,
  };
}
