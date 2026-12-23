import { createHash } from "node:crypto";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_TRACKED_KEYS = 2_000;

const requestLog = new Map<string, number[]>();

/**
 * Escapes untrusted text before interpolation into HTML email templates.
 */
export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Strips CR, LF, and ASCII control characters to prevent email header injection.
 */
export function sanitizeHeaderValue(value: string, maxLength = 180): string {
  return value
    .replace(/[\r\n\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * One-way SHA-256 hash so raw client IP addresses are never retained in memory.
 */
export function hashClientKey(rawIp: string): string {
  return createHash("sha256").update(rawIp).digest("hex").slice(0, 24);
}

/**
 * Sliding-window rate limiter with bounded memory pruning.
 * Note: For multi-instance serverless deployments, replace with a shared store
 * (e.g., Upstash Redis / Vercel KV / Cloudflare Turnstile + platform WAF).
 */
export function checkRateLimit(hashedKey: string): {
  limited: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();

  if (requestLog.size > MAX_TRACKED_KEYS) {
    for (const [key, times] of requestLog.entries()) {
      const fresh = times.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) requestLog.delete(key);
      else requestLog.set(key, fresh);
    }
  }

  const timestamps = (requestLog.get(hashedKey) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS,
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000),
    );
    requestLog.set(hashedKey, timestamps);
    return { limited: true, retryAfterSeconds };
  }

  timestamps.push(now);
  requestLog.set(hashedKey, timestamps);
  return { limited: false, retryAfterSeconds: 0 };
}

/**
 * Rejects cross-origin POST requests unless explicitly allow-listed.
 */
export function isAllowedOrigin(request: Request): boolean {
  const originHeader = request.headers.get("origin");
  if (!originHeader) {
    return true;
  }

  const allowList = (process.env.ALLOWED_ENQUIRY_ORIGINS ?? "")
    .split(",")
    .map((entry) => entry.trim().replace(/\/+$/, ""))
    .filter(Boolean);

  const normalizedOrigin = originHeader.trim().replace(/\/+$/, "");
  if (allowList.length > 0) {
    return allowList.includes(normalizedOrigin);
  }

  try {
    const originHost = new URL(normalizedOrigin).host.toLowerCase();
    const requestHost = (
      request.headers.get("x-forwarded-host") ??
      request.headers.get("host") ??
      ""
    )
      .split(",")[0]
      ?.trim()
      .toLowerCase();

    if (!requestHost) return true;
    return originHost === requestHost;
  } catch {
    return false;
  }
}
