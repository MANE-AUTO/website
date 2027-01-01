# Musibau Azeez Nigeria Enterprises (MANE) website

Marketing site for the MANE auto workshop in Yaba, Lagos. Built with Next.js (App Router), React, TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_GA_ID` to turn on Google Analytics. Without it, no analytics or cookie banner load. With it, analytics load only after a visitor accepts the banner.

## Where to change things

| What | File |
| --- | --- |
| Phone, email, address, opening hours, client names | `src/config/site.ts` |
| Services and estimator prices | `src/data/services.ts` |
| Text on each service page | `src/data/service-details.ts` |
| Articles | `src/data/articles.ts` |
| Car parts and warning signs | `src/data/parts.ts` |
| Homepage photos | `src/data/hero-slides.ts` (files in `public/images/workshop/`) |
| Homepage client logos | `src/components/home/ClientMarquee.tsx` |
| Page titles and share previews | each `src/app/**/page.tsx`, via `src/lib/metadata.ts` |

Opening hours have a display value and 24-hour values in `site.ts`; update both.
