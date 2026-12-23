# ARP Enterprises

Next.js project foundation for **ARP Enterprises** (real estate, land development, construction, and property management).

## Stack

- Next.js 16 (App Router, Turbopack, `src/` directory, `@/*` alias)
- React 19 & TypeScript
- Tailwind CSS v4 with centralized CSS custom properties (`src/styles/tokens.css`)
- ESLint (`eslint-config-next`)

## Scripts

```bash
npm run dev    # Start local development server
npm run lint   # Run ESLint checks
npm run build  # Build production bundle
npm run start  # Serve production build
```

## Notes

- Brand design tokens live in `src/styles/tokens.css` and are exposed in `src/app/globals.css`.
- Original unmodified transparent brand logo resides at `public/brand/arp-properties-logo.png` (`768 × 692`).
- Motion token constants in `src/lib/motion.ts` are prepared for future GSAP ScrollTrigger and Framer Motion integration without installing animation libraries yet.
