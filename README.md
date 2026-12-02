# Sunidhi Investments Consultancy

The application is in `artifacts/sunidhi-investments`. This repository is a pnpm workspace containing the React/Vite website, shared TypeScript libraries, and an optional Express/PostgreSQL API.

## Run locally

Requirements: Node.js 22.15 or newer and pnpm 10.17.1.

From the `Sunidhi_Investment_Consultants` folder:

```powershell
corepack pnpm install --frozen-lockfile
Copy-Item .env.example .env
node scripts/dev.mjs
```

Only copy `.env.example` if `.env` does not already exist. The website runs at **http://127.0.0.1:5173**. The current checkout already has dependencies and `.env` configured; run `node scripts/dev.mjs` to start it again. Stop it with Ctrl+C.

This machine also has a project-local pnpm installation, so checks can be run without installing anything globally:

```powershell
node .tools/pnpm/node_modules/pnpm/bin/pnpm.cjs run build
node .tools/pnpm/node_modules/pnpm/bin/pnpm.cjs test
```

On a machine with pnpm available, use `pnpm dev`, `pnpm build`, `pnpm typecheck`, and `pnpm test`. The build checks all workspaces, builds the website, prerenders its public pages, and builds the optional API. `node scripts/check-build.mjs` verifies the generated HTML, sitemap, and local asset references after a build.

## Client changes

- New responsive navy, white and gold layout with an image carousel, pause/previous/next controls and reduced-motion support.
- Existing professional qualifications and four existing testimonials are more prominent; no registrations, ratings or client quotes were invented.
- Financial planning title, portfolio title and sharing image no longer say “in Indore”. Office address and useful local service metadata remain available.
- Financial services can be filtered by goal. Consultation buttons preselect the matching service.
- Interactive SIP illustration supports monthly contribution, duration and assumed return, with clear calculation assumptions.
- Enquiries include contact information, service, goals, preferred contact time and optional related follow-up permission in a structured WhatsApp draft.
- `/feedback` lets visitors rate a consultation, leave private feedback and request a follow-up through WhatsApp.
- Pages include descriptive titles, canonical links, social previews, advisor/business/service structured data, a sitemap and robots.txt.

## Enquiries and post-visit follow-up

The client chose to keep using WhatsApp. The public forms **do not save leads to a database, CRM, email service or browser storage**, and they do not send messages automatically. Visitors prepare a draft, then open WhatsApp and tap Send themselves. They can return to edit without losing their entries.

After a consultation, Smita can share `<website-domain>/feedback` in the existing WhatsApp conversation. That page prepares a private feedback message and optionally requests a follow-up. Feedback is not published on the site. Follow-up scheduling, reminders and messages remain manual in WhatsApp; no unattended automation has been connected.

The Express API and database packages are retained for possible future use. They are not required to run this website. If enabling that API later, configure `DATABASE_URL`, apply its migrations and configure allowed origins; there is no public lead dashboard.

## Edit content

| Content | File |
| --- | --- |
| Business, contact details, services, qualification metadata, testimonials | `artifacts/sunidhi-investments/src/config/site.ts` |
| Displayed advisor introduction and qualifications | `artifacts/sunidhi-investments/src/components/site/about.tsx` |
| Page titles, descriptions, canonical URL configuration | `artifacts/sunidhi-investments/src/config/seo.ts` |
| Brand colors, typography and responsive layout | `artifacts/sunidhi-investments/src/index.css`, `src/redesign.css` |
| Hero photos and captions | `artifacts/sunidhi-investments/src/components/site/hero.tsx` |
| Form message formats | `artifacts/sunidhi-investments/src/lib/whatsapp.ts`, `src/pages/feedback.tsx` |

Use client-approved replacements for photos or testimonial text. Existing content has been retained as supplied by the repository. Credentials do not imply a verified AMFI, IRDAI or SEBI registration.

## Production

No deployment was made. Before publishing on the client's hosting, set `VITE_SITE_URL` to the actual HTTPS domain **at build time** so canonical links, sharing URLs and the sitemap use that domain. Do not leave localhost in a production build.

```powershell
pnpm build
node scripts/check-build.mjs
```

Publish `artifacts/sunidhi-investments/dist/public`. The existing `vercel.json` also targets that output. Hosts must serve the generated directory indexes, and fall back to `404.html` for unknown paths. Do not publish source `.env` files, `.tools`, `node_modules` or optional API/database files as static assets.

Let Vite select its development/production mode; avoid setting `NODE_ENV=development` in the shared `.env`, as that would generate a development React bundle during a production build.

The feedback route is marked `noindex` and excluded from the sitemap. SEO implementation follows [Google Search Central guidance](https://developers.google.com/search/docs/fundamentals/seo-starter-guide); actual search performance depends on indexing, competition, content and ongoing business activity.

## Image credits

The original investment illustration and Smita's portrait came from this repository. Additional photos illustrate goals; they do not depict Sunidhi clients or its office:

- [Education / graduation — Md. Sabbir Sikder, Unsplash](https://unsplash.com/photos/graduates-toss-caps-in-the-air-celebrating-b3uW0NoKFSg).
- [Mountain lake / retirement imagery — Unsplash](https://unsplash.com/s/photos/lake), image identifier `photo-1503614472-8c93d56e92ce`.

Optimized local WebP versions are included, so the carousel does not depend on third-party image requests.

## Verification

On 1 December 2026, all workspace TypeScript checks, the website production build, the optional API build, eight calculator/WhatsApp tests, and the generated-site checks passed. The final site checks covered 15 sitemap routes plus the feedback page and 195 local asset references. The preview server was started successfully and returned HTTP 200, then stopped after verification.

Visual browser checks remain pending because the browser connection was unavailable and Computer Use could not verify Chrome's current URL. The build emits non-blocking sourcemap messages for the existing UI tooltip/sheet modules.
