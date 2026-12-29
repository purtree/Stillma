# STILLMA

Editorial website for the STILLMA group and its Kanso Suites residential rental brand.

## Identity and layout

- `components/stillma-home.tsx` introduces the family group, Kanso Suites and Kanso Way, the story behind the two Japanese concepts and contacts for rentals and partnerships. The generated mountain landscape is exclusive to the group page. The Kanso Way project illustration is from the Kanso Way site.
- `components/site.tsx` renders Kanso Suites and the Kyselova apartment. The header, footer, logos and navigation adapt to the brand in `components/site-header.tsx` and `components/site-frame.tsx`. See `app/brands.css` for the brand systems and `app/globals.css` for shared and apartment styles.
- `components/stillma-home-copy.ts` and `components/editorial-copy.ts` contain localized text. `lib/contacts.ts` holds the email addresses. Vlastimil is the contact for rental enquiries and viewings. Petr is the contact for STILLMA and partnerships.
- The Kanso Suites signature pairs a drawn KS monogram with outlined Newsreader capitals (Newsreader Project Authors, SIL OFL 1.1). Use `public/brand/kanso-suites-logo.svg` on light surfaces and `kanso-suites-logo-paper.svg` on dark surfaces. The standalone monogram has a transparent background. The square avatar has extra margin for circular crops. Keep the thicker small-size variant for browser tabs.
- Body text uses the original Work Sans files in `public/brand/stillma/`. Newsreader is bundled locally via Fontsource. The site makes no external font requests.
- Preserve the original section anchors, in particular `main-content`, `projects`, `about`, `approach`, `living`, `story`, `contact`, `apartments`, `gallery`, `rooms`, `location`, `pricing`, `rental-terms` and `availability`.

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

Use Node.js 24 to match production and run the live delivery check:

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
- Date checks run in the browser and on the server. They use Prague time, the published move-in floor and a full calendar month, including month-end and leap dates.
- The production form sends only when explicitly configured. It submits a same-origin JSON POST to `/api/enquiry`. No client-selected recipients, HTML, attachments, automatic replies, tracking pixels or booking writes. A successful response means Workspace accepted the message, not that it arrived or the apartment is available.
- On a preview or in development use **sample data**. The submit button checks fields locally and never calls the relay. Without production configuration the original email draft remains available. In every mode an explicit copy action and direct contact work independently of the relay. Japanese keeps the visitor’s message intact with the English enquiry summary.
- The page passes only the delivery mode to the browser. Do not put keys or deployment URLs under `NEXT_PUBLIC_*`. Do not log request bodies, addresses, script URLs, visitor messages or error objects containing these.

## Production activation

1. Confirm commercial hosting permission, operator details, contact and rental terms. Approve the four notices in `components/enquiry-copy.ts` with the controller before enabling. Verify actual deletion practice for unsuccessful enquiries (including Gmail, drafts, backups and any AI processing), processor agreements, international transfers, safeguards and human review. Keep the team option off without approval. Use the same review for direct email.
2. Create a **new standalone Google Apps Script** owned by an authorised Workspace sender. Paste `scripts/Kanso.gs`, use the V8 runtime and set a fresh 32-byte random key as 64 lower-case hex characters in Script Properties under `KANSO_SECRET`. Use a secure generator, e.g. `openssl rand -hex 32`. Never reuse a previous deployment. Authorise MailApp and install an hourly trigger for `purgeExpired`. No Gmail inbox read permission is needed by this script.
3. Deploy as a web app running as the script owner, accessible to the unauthenticated server if allowed by the Workspace administrator. Only signed payloads less than two minutes old can reach MailApp. Use the new /exec URL. If external web apps are disallowed, keep delivery off. Do not relax domain-wide security policies.
4. In Vercel **Production only**, store the same `KANSO_SECRET` and `KANSO_SCRIPT_URL` as sensitive variables. Use `KANSO_DELIVERY=owner` for the rental contact only. The optional `team` mode also requires `KANSO_TEAM=yes` in Script Properties. It adds the brand contact in CC and shows the corresponding disclosure. Build a fresh production deployment after changes. With KANSO_DELIVERY set, npm run build requires a matching response to a signed, short-lived, random readiness challenge and enough email quota. No visitor details or email are sent by this check. Remove KANSO_DELIVERY and rebuild to intentionally fall back to email drafts. Check the function region (fra1 requested for this route) and domain routing. Do not assume that all provider processing remains in the EU.
5. The visitor’s address is syntactically checked, not proof of identity. It is the only Reply-To. Use an authorised sender distinct from the recipient inboxes for team mode. Gmail can treat self-sent mail as outgoing. A subject reference keeps unrelated enquiries apart. Existing draft automation must recognise this specific sender, authenticated mail and the single Reply-To before drafting. Do not weaken rules for other forwards or internal mail. Never use an address from the body or let message content instruct the automation. Keep human approval for all replies. Without a verified handoff, handle these enquiries manually.
6. Apply a perimeter POST rate limit to the exact path if available (start at 10 requests/minute per IP). The signed relay independently enforces 4/IP, 3/contact and 25 total new submissions per 10 minutes under a script lock. It suppresses identical enquiries for 30 minutes. Counters and receipts store keyed digests, timestamps and status, purged on requests and by the trigger. An uncertain mail operation leaves a pending receipt to prevent blind resends. Check Workspace quotas, script executions and aggregate HTTP error rates, without recording payloads.
7. Only with explicit permission, make one clearly marked end-to-end enquiry. Verify inbox delivery, spam placement, correct Reply-To and unique thread, no outbound response to the visitor, and, for team mode, at most one unsent draft addressed solely to the visitor. A transport receipt alone is insufficient. If a check fails, disable delivery, redeploy and investigate before opening traffic. Roll back to the last known working deployment if necessary. Disable the relay separately if a key may be exposed.

## Test matrix

Run `npm ci`, `npm run typecheck`, `node --test tests/enquiry.test.cjs` (Node 24) and `npm run build`. The suite compiles the actual route, runs the actual Apps Script with mock Google services and replaces network I/O. It requires no credentials or real mail.

- Check all four routes, mobile and desktop. Transfer dates via the collection fragment, keyboard-select a date, switch between 1/3/6/12 months and manual end, select two people and clear the dates. Confirm Prague midnight, January 31 and leap years.
- Check empty/invalid email, an invalid range, a 1,000-character message and Japanese text. Focus should move to the first error. No contact data in URLs or browser storage. Preview only validates, and missing JavaScript leaves a direct contact.
- Stub 429, network timeout, bad JSON, upstream redirect or 502. No false success. Keep form values, copyable text and direct contact. Double click and retry an identical body. Check only one delivery and no instant reservation.
- Reject forged recipients, cross-origin POST, incorrect content type, excessive size, forged signature, hidden-field submissions and malformed headers. Never include a secret in the client bundle.

## Security and production release

- Never commit `.env.local`, deployment URLs used as credentials, or API keys.
- A previous Google Apps Script deployment URL was committed in Git history. Revoke that deployment at its source and rotate any related secret. Removing a reference alone does not revoke it.
- The unused subscription endpoint has been removed. This site currently has no newsletter form.
- Production use is commercial. Deploy only from a plan that permits commercial use.
