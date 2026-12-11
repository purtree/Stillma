# STILLMA

Editorial hospitality website for STILLMA and Kanso Suites.

## Stack
- Next.js 16 App Router
- React 19
- TypeScript
- Custom CSS design system
- Vercel hosting

## Routes
- / — STILLMA (English)
- /cs — STILLMA (Czech)
- /kanso-suites — Kanso Suites (English)
- /cs/kanso-suites — Kanso Suites (Czech)
- /kanso-suites/kyselova-5 — Property detail (English)
- /cs/kanso-suites/kyselova-5 — Property detail (Czech)

## Local setup
Install Node.js 20.9+, run npm install, copy .env.example to .env.local only after a fresh Apps Script URL has been issued, then run npm run dev.

Before production, run npm run typecheck and npm run build.

## Security
A previous .env.local was committed. Removing it from the current branch does not erase historical copies. Rotate the Apps Script deployment URL and rewrite repository history before considering that credential safe. Never commit .env.local or credentials.

## Photography
Keep full-resolution originals archived outside the public repository. Publish only curated, resized AVIF/WebP derivatives under public/images.
