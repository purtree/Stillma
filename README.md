# STILLMA

Editorial website for the STILLMA group and its Kanso Suites residential rental brand.

## Identity and layout

- `components/stillma-home.tsx` introduces the family group, Kanso Suites and Kanso Way, the story behind the two Japanese concepts and contacts for rentals and partnerships. The group page uses two sizes of an original AI-generated light oak relief in `public/brand/stillma/`. Kanso Suites uses the real apartment photos. The Kanso Way project illustration is from the Kanso Way site.
- `components/site.tsx` renders Kanso Suites and the Kyselova apartment. The header, footer, logos and navigation adapt to the brand in `components/site-header.tsx` and `components/site-frame.tsx`. See `app/brands.css` for the brand systems and `app/globals.css` for shared and apartment styles.
- `components/stillma-home-copy.ts` and `components/editorial-copy.ts` contain localized text. `lib/contacts.ts` holds the email addresses. Vlastimil is the contact for rental enquiries and viewings. Petr is the contact for STILLMA and partnerships.
- The Kanso Suites signature pairs a drawn KS monogram with outlined Newsreader capitals (Newsreader Project Authors, SIL OFL 1.1). Use `public/brand/kanso-suites-logo.svg` on light surfaces and `kanso-suites-logo-paper.svg` on dark surfaces. The standalone monogram has a transparent background. The square avatar has extra margin for circular crops. Keep the thicker small-size variant for browser tabs.
- Body text uses the original Work Sans files in `public/brand/stillma/`. Newsreader is bundled locally via Fontsource. The site makes no external font requests.
- Preserve the original section anchors, in particular `main-content`, `projects`, `about`, `approach`, `living`, `story`, `contact`, `apartments`, `gallery`, `rooms`, `location`, `pricing`, `rental-terms` and `availability`. The collection also links to `#move-in`, `#sauna` and the full album at `#gallery-all`.

Only current public offers appear on the website. Do not publish internal strategy documents or unannounced projects. The year 2001 refers to the family business background, not the founding of STILLMA.

## Public domains

- `www.stillma.com` — English
- `www.stillma.com/ja` — Japanese (including the Kanso Suites collection and Kyselova detail)
- `www.stillma.cz` — Czech
- `www.stillma.de` — German

Apex domains redirect to their `www` host. Each country domain displays its language at the root. The public property URL is `/kanso-suites/Kyselova` on all three domains. Japanese uses `/ja/kanso-suites/Kyselova`.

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

The gallery contains 28 unique photographs exported from the supplied source set. Three lead images and six complementary views introduce the rooms. Filter the gallery by room or expand all 28 images. The gallery uses native dialog navigation, touch gestures, keyboard controls and static AVIF derivatives capped at 1600px on the longest edge, with smaller responsive variants. All public photo exports have EXIF, XMP, IPTC and ICC metadata removed. Source originals are not published in the repository. No client-side ZIP loading or image upscaling is used.

Keep full-resolution originals archived outside the public repository. Publish curated, resized AVIF/WebP derivatives under `public/images`.

## Content and enquiry

- `components/editorial-copy.ts` holds the existing Kanso Suites content in Czech, English, German and Japanese. Keep commercial facts consistent across languages. Parent homepage copy lives separately in `components/stillma-home-copy.ts`.
- `lib/routing.ts` defines public language domains and preview routes. Public links omit language prefixes; preview links retain them.
- Update `firstMoveIn` in `lib/rental-dates.ts` to change the move-in date across the site. Once that day has passed, the notice disappears and the calendar starts on the current Prague date. The date is not a live vacancy feed.
- The collection date bar passes move-in, rental length and occupancy to the detail page via the URL fragment. Flatio is a separate booking option with its own pricing and availability. No personal details are passed to Flatio.
- The Japanese enquiry interface prepares a draft in English, with the original user message preserved.
- The enquiry form validates a minimum calendar month, including month-end dates, using the current date in Prague.
- Preparing an enquiry opens the visitor's email application. The visitor sends the message themselves; no form backend or live availability integration is configured.
- Direct contact, a copyable email draft, a keyboard-accessible calendar and localized form errors provide alternative ways to enquire.
- Confirm any additional legal disclosures or changes to the rental terms with the owner.

## Security and production release

- Never commit `.env.local`, deployment URLs used as credentials, or API keys.
- A previous Google Apps Script deployment URL was committed in Git history. It must be revoked and rotated in Google Apps Script; removing the file from the current branch does not erase historical copies.
- The unused subscription endpoint has been removed. This site currently has no newsletter form.
- Production use is commercial. Deploy only from a Vercel plan that permits commercial use.
- Before a commercial launch, complete the legal operator details, public contact details, privacy notice and final rental-contract terms. Do not invent these fields.
- The rental calendar opens a prefilled email draft. It is not connected to live availability and does not create an instant booking.
