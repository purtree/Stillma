# STILLMA

Editorial website for the STILLMA group and its Kanso Suites residential rental brand.

## Public domains

- `www.stillma.com` — English
- `www.stillma.cz` — Czech
- `www.stillma.de` — German

Apex domains redirect to their `www` host. Each country domain displays its language at the root. The public property URL is `/kanso-suites/Kyselova` on all three domains.

## Internal application routes

- `/` — STILLMA (English)
- `/cs` — STILLMA (Czech)
- `/de` — STILLMA (German)
- `/kanso-suites` — Kanso Suites (English)
- `/cs/kanso-suites` — Kanso Suites (Czech)
- `/de/kanso-suites` — Kanso Suites (German)
- `/kanso-suites/kyselova-5` — property detail (English)
- `/cs/kanso-suites/kyselova-5` — property detail (Czech)
- `/de/kanso-suites/kyselova-5` — property detail (German)

The root `proxy.ts` maps the public country domains and memorable property URL to the internal Next.js routes.

## Stack and local checks

- Next.js 16 App Router and Proxy
- React 19
- TypeScript
- Custom CSS design system
- Vercel hosting

Use Node.js 20.9 or later:

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

## Photography

The living-room photograph is a separate 800 × 533 px image. The other five room images are crops from one 600 × 400 px contact sheet. They are intentionally shown as small gallery tiles; lightbox viewing does not invent detail that is absent from the source image. Obtain and archive the individual full-resolution originals before publishing a large-format premium gallery.

Keep full-resolution originals archived outside the public repository. Publish curated, resized AVIF/WebP derivatives under `public/images`.

## Security and production release

- Never commit `.env.local`, deployment URLs used as credentials, or API keys.
- A previous Google Apps Script deployment URL was committed in Git history. It must be revoked and rotated in Google Apps Script; removing the file from the current branch does not erase historical copies.
- The unused subscription endpoint has been removed. This site currently has no newsletter form.
- Production use is commercial. Deploy only from a Vercel plan that permits commercial use.
- Before a commercial launch, complete the legal operator details, public contact details, privacy notice and final rental-contract terms. Do not invent these fields.
- The rental calendar opens a prefilled email draft. It is not connected to live availability and does not create an instant booking.
