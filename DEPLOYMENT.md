# ARP Enterprises — Deployment & Operations Guide

## 1. Environment Variables

Copy `.env.example` to `.env.local` for local verification, or configure these keys in your hosting provider's secrets manager (never commit `.env.local` and never prefix secrets with `NEXT_PUBLIC_`).

| Variable | Scope | Purpose |
| --- | --- | --- |
| `ENQUIRY_PROVIDER` | Server | `"resend"` (recommended) or `"webhook"` |
| `RESEND_API_KEY` | Server | Resend API key for transactional enquiry email delivery |
| `ENQUIRY_FROM_EMAIL` | Server | Verified sender (`ARP Website <enquiries@yourdomain>`) |
| `ENQUIRY_TO_EMAIL` | Server | Verified ARP inbox receiving submitted enquiries |
| `ENQUIRY_WEBHOOK_URL` | Server | Alternative HTTPS webhook endpoint (production requires `https:`) |
| `ENQUIRY_WEBHOOK_SECRET` | Server | Optional Bearer secret sent to webhook endpoint |
| `ALLOWED_ENQUIRY_ORIGINS` | Server | Comma-separated allowed Origin URLs (defaults to same-origin `Host`) |
| `NEXT_PUBLIC_SITE_URL` | Public | Verified canonical origin URL (no trailing slash) |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Public | Set to `"true"` **only** on live production to unlock indexing |
| `GOOGLE_SITE_VERIFICATION` | Server | Google Search Console HTML verification meta token |

## 2. Build & Deployment Commands

Do not deploy automatically until client approval and required env vars are confirmed.

```powershell
# Verification before deployment
npm run lint
npx next typegen
npx tsc --noEmit
npm run build

# Node self-hosting start (production)
npm run start
```

### Recommended Hosting (Vercel / Node.js 20+)
1. Import repository and confirm Node.js 20+ runtime.
2. Add all required server-side environment variables in **Preview** (leave `NEXT_PUBLIC_ALLOW_INDEXING=false` and enquiry secrets unset or sandboxed) and **Production**.
3. Attach the verified custom domain over HTTPS and update `NEXT_PUBLIC_SITE_URL` + `ALLOWED_ENQUIRY_ORIGINS`.
4. For multi-instance serverless deployments, replace the in-memory limiter in `src/lib/enquiry-security.ts` with Upstash Redis / Vercel KV or platform WAF rate limiting.
5. Optional: add a nonce-based `Content-Security-Policy` header at the edge/proxy once final third-party analytics/CAPTCHA scripts are confirmed.

## 3. Search Console, Business Profile & Analytics

1. Set `GOOGLE_SITE_VERIFICATION` in production and redeploy, then verify ownership in Google Search Console.
2. Once `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_ALLOW_INDEXING=true` are active, submit `https://<your-domain>/sitemap.xml`.
3. Create/verify **Google Business Profile** listings for Mudigere and Bengaluru only after exact street addresses and phone numbers are confirmed.
4. Add privacy-compliant analytics (e.g., GA4 / Plausible) only after Privacy Policy approval and any required consent decisions.

## 4. Updating Verified Contact Details

Edit `src/data/contact.ts` (`ARP_CONTACT`) with verified `phone`, `phoneHref`, `email`, `whatsapp`, `whatsappHref`, `businessHours`, and office `address`/`mapUrl`. Both `/contact`, `SiteFooter`, and `Organization` / `RealEstateAgent` JSON-LD update automatically.

## 5. Updating Property Inventory

1. Add optimized approved photographs inside `public/images/properties/<slug>/` (WebP/AVIF recommended).
2. Add typed `PropertyRecord` entries to `PROPERTY_INVENTORY` in `src/data/properties.ts` (`published: true`).
3. Ensure accurate `extent` (`acre`, `gunta`, `sq-ft`, `sq-m`), explicit `price.basis` (`total`, `per-acre`, `per-gunta`, `per-sq-ft`, `on-request`), honest `availability`, and accurate `inspectionReview` / `documentationReview` records.
4. Once listings exist, `/properties`, populated category pages, and `/properties/[slug]` automatically become indexable and enter `sitemap.xml`.

## 6. Publishing Insights Articles

1. Add typed `InsightArticle` entries to `INSIGHT_ARTICLES` in `src/data/insights.ts` (or connect your CMS adapter inside `src/lib/insights.ts`).
2. For property law, documentation, financial, or investment topics, set `requiresExpertReview: true`, include verified `sources`, and populate `reviewedBy` / `reviewedAt` before setting `status: "published"`.
3. Once at least one approved article is published, **Insights** automatically reappears in primary navigation, `/insights` becomes indexable, and `/insights/[slug]` enters `sitemap.xml`.

## 7. Legal & Disclosure Pages

Add approved routes (e.g., `/privacy`, `/terms`, property advertising disclosures) and register them in `LEGAL_LINKS` inside `src/components/layout/SiteFooter.tsx`.

## 8. PWA Updates & Cache Invalidation

The website uses Next.js App Router's native manifest (`src/app/manifest.ts` → `/manifest.webmanifest`), padded brand icons under `public/icons/`, and a lightweight service worker (`public/sw.js`) compatible with Next.js Turbopack and Vercel HTTPS.

### Caching Policy
- **`/_next/static/*` & `.woff2` fonts:** Cache-first (hashed immutable assets).
- **`/images/*`, `/brand/*`, `/icons/*`, `/_next/image`:** Stale-while-revalidate.
- **HTML navigations (including `/`, `/properties`, `/properties/*`, `/contact`, `/sell-property`):** Strict **network-first** with no HTML caching, falling back to the branded `/offline` page when disconnected. Current property availability is never served from a stale cache.
- **Enquiries & sensitive requests (`POST`, `/api/*`, `Authorization`, `no-store`/`private`, `Set-Cookie`):** Bypassed completely; never cached and never queued offline.

### Releasing Updates
1. `/sw.js` is served with `Cache-Control: no-cache, no-store, must-revalidate` and registered with `updateViaCache: "none"`, so browsers check for a new worker on every load after a Vercel deploy.
2. When changing `PRECACHE_URLS`, offline fallback markup/assets, or caching rules, **bump `CACHE_VERSION`** in `public/sw.js` (e.g. `arp-pwa-v1` → `arp-pwa-v2`).
3. On activation, the new service worker automatically deletes obsolete cache buckets via `caches.delete(...)` and claims open clients safely.
4. No push notifications or background enquiry synchronization are enabled in this release.
