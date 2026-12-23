# ARP Enterprises

Website for **ARP Enterprises** — real estate, land development, construction, and property management across Karnataka.

Built with **Next.js 16 (App Router + Turbopack)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **GSAP ScrollTrigger**.

## Routes

- `/` — Homepage (hero with integrated property search, category discovery, expertise cards, about introduction)
- `/properties` — Property search and listing view (currently empty until approved inventory is supplied)
- `/properties/category/[slug]` — Category-scoped property listings (4 categories)
- `/properties/[slug]` — Reusable property detail page with gallery and lightbox
- `/sell-property` — Property selling enquiry form
- `/services` — Property inspection, documentation/transaction coordination, management, and staffing
- `/construction` — Construction and land development capabilities and scroll-driven process
- `/about` — Company overview, original ARP Properties artwork, leadership, principles, and Karnataka presence
- `/insights` & `/insights/[slug]` — CMS-ready insights listing and article template (hidden from primary nav until articles are published)
- `/contact` — Asymmetric contact page with contextual enquiry prefill
- `/api/enquiries` — Validated server-side enquiry submission endpoint (Resend REST API or HTTPS webhook)
- `/robots.txt` & `/sitemap.xml` — Indexing controls and dynamic sitemap

## Local Setup

Requires **Node.js 20+**.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Quality Checks

```bash
npm run lint
npx next typegen
npx tsc --noEmit
npm run build
```

## Environment Variables

See [`.env.example`](./.env.example) for all supported variables. Never commit `.env.local` or prefix secrets with `NEXT_PUBLIC_`.

| Variable | Scope | Purpose |
| --- | --- | --- |
| `ENQUIRY_PROVIDER` | Server | `"resend"` (recommended) or `"webhook"` |
| `RESEND_API_KEY` | Server | Resend API key for transactional email delivery |
| `ENQUIRY_FROM_EMAIL` | Server | Verified sender address on your domain |
| `ENQUIRY_TO_EMAIL` | Server | Verified ARP recipient inbox |
| `ENQUIRY_WEBHOOK_URL` | Server | Alternative HTTPS webhook endpoint |
| `ENQUIRY_WEBHOOK_SECRET` | Server | Optional Bearer secret for webhook requests |
| `ALLOWED_ENQUIRY_ORIGINS` | Server | Comma-separated allowed Origin URLs |
| `NEXT_PUBLIC_SITE_URL` | Public | Verified canonical production URL (no trailing slash) |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Public | Set to `"true"` **only** on live production |
| `GOOGLE_SITE_VERIFICATION` | Server | Optional Google Search Console verification token |

Leave enquiry credentials blank to keep online submission safely disabled (`503 NOT_CONFIGURED`).

## Deployment (Vercel)

1. Push the repository to GitHub and import it into Vercel.
2. Confirm the framework preset is **Next.js** and Node.js version is **20+**.
3. Configure environment variables in Vercel (**Preview** and **Production**):
   - Leave `NEXT_PUBLIC_ALLOW_INDEXING=false` on Preview deployments.
   - Set `NEXT_PUBLIC_SITE_URL`, `ALLOWED_ENQUIRY_ORIGINS`, enquiry provider credentials, and `NEXT_PUBLIC_ALLOW_INDEXING=true` only on final Production launch.
4. For multi-instance serverless traffic, replace the in-memory limiter in `src/lib/enquiry-security.ts` with shared KV/Redis or platform WAF rules.

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for full operational details, including updating verified contact information (`src/data/contact.ts`), adding real property listings (`src/data/properties.ts`), publishing reviewed insights (`src/data/insights.ts`), and adding legal pages.
