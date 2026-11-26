# Post in Peace — Marketing Website

Official marketing site for **Post in Peace**, a Chrome extension that helps people control who can find and interact with them on Instagram.

**Domain:** [https://postinpeace.app](https://postinpeace.app)

The Chrome extension lives in a separate repository. This project is the public website only.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Lucide-ready UI primitives (`Button`)
- Vercel-compatible static/SSR deployment
- npm

No authentication, database, paid services or external API dependencies.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript (`tsc --noEmit`) |

## Project structure

```text
src/
  app/                 # Routes, metadata, sitemap, robots, OG image
  components/          # Layout, homepage sections, early access, UI
  content/             # Typed TypeScript content modules (guides, tools, use cases, legal)
  lib/                 # Site config, SEO helpers, waitlist interface, utils
  templates/           # Shared content page templates
```

### Content model

Editorial and SEO pages use **typed TypeScript modules** — no Contentlayer, MDX or CMS.

- Set `status: "published"` to include a document in navigation listings and `sitemap.xml`.
- `status: "draft"` pages remain reachable by direct URL, show an under-review notice where relevant, and receive `noindex` metadata.
- Drafts are excluded from public listings and the sitemap. `robots.txt` allows crawling; indexing is controlled via metadata.

Content files:

- `src/content/guides.ts`
- `src/content/tools.ts`
- `src/content/use-cases.ts`
- `src/content/legal.ts`
- `src/content/features.ts` (homepage feature copy)

### Design tokens

Brand colours, typography and spacing live in `src/app/globals.css` (`:root` + `@theme inline`). Primary accent: `#FF0080` (`--color-hot-pink`).

### Product preview

`src/components/home/product-preview.tsx` is a clearly labeled, replaceable placeholder. Swap it when real extension screenshots are available. Do not invent detailed product UI.

### Early access / waitlist

`src/lib/waitlist.ts` isolates the submission interface. Until a provider is connected:

- Submissions are disabled
- The UI shows an honest coming-soon state

Enable later by wiring a provider and flipping `siteConfig.earlyAccess.enabled`.

### Legal pages

`/privacy` and `/terms` are accessible draft shells with visible under-review notices and `noindex`. Do not invent compliance claims until reviewed against the real extension.

## Routes

| Route | Notes |
| --- | --- |
| `/` | Homepage |
| `/features` | Feature overview |
| `/guides` | Guide index (published only) |
| `/guides/[slug]` | Guide pages |
| `/tools/[slug]` | Tool landing pages |
| `/use-cases/[slug]` | Use-case pages |
| `/privacy` | Draft privacy shell |
| `/terms` | Draft terms shell |

## Deployment

Deploy to Vercel (or any Node host that supports Next.js). Set the production domain to `postinpeace.app`. Canonical URLs and sitemap entries already use `https://postinpeace.app`.

## Still needed before launch

- Real extension screenshots for the product preview
- Waitlist provider (or backend) for early access emails
- Legal review of privacy and terms against actual data handling
- Publish SEO guide / tool / use-case content when ready (`status: "published"`)
- Optional: social profiles and contact refinements in `src/lib/site-config.ts`
