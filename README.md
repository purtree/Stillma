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
npm ci
npm run typecheck
npm run build
npm run dev
```

## Photography

The gallery contains 28 unique photographs exported from the supplied source set. Seven representative views introduce the rooms; the full selection expands on request. The gallery uses native dialog navigation and static AVIF derivatives capped at 1600px on the longest edge, with smaller responsive variants. All public photo exports have EXIF, XMP, IPTC and ICC metadata removed. Source originals are not published in the repository. No client-side ZIP loading or image upscaling is used.

Keep full-resolution originals archived outside the public repository. Publish curated, resized AVIF/WebP derivatives under `public/images`.

## Content and enquiry

- `components/editorial-copy.ts` holds the Czech, English and German content. Keep commercial facts consistent across languages.
- `lib/routing.ts` defines public language domains and preview routes. Public links omit language prefixes; preview links retain them.
- The enquiry form validates a minimum calendar month, including month-end dates, using the current date in Prague.
- Preparing an enquiry opens the visitor's email application. The visitor sends the message themselves; no form backend or live availability integration is configured.
- Direct contact, a copyable email draft, a keyboard-accessible calendar and localized form errors provide alternative ways to enquire.
- Operator identity and final privacy information require the owner's confirmed public details. Do not invent them.

## Security and production release

- Never commit `.env.local`, deployment URLs used as credentials, or API keys.
- A previous Google Apps Script deployment URL was committed in Git history. It must be revoked and rotated in Google Apps Script; removing the file from the current branch does not erase historical copies.
- The unused subscription endpoint has been removed. This site currently has no newsletter form.
- Production use is commercial. Deploy only from a Vercel plan that permits commercial use.
- Before a commercial launch, complete the legal operator details, public contact details, privacy notice and final rental-contract terms. Do not invent these fields.
- The rental calendar opens a prefilled email draft. It is not connected to live availability and does not create an instant booking.
