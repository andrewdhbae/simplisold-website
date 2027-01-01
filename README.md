# SimpliSold

Production website for [SimpliSold](https://simplisoldusa.com), a direct cash home buyer. Built with Next.js (App Router), TypeScript, and Tailwind CSS.

The visual system is strictly blue and white: `#1E3A8A` / `#1E40AF` for headings, `#3B5998` for body text, `#2563EB` / `#3B82F6` for buttons and accents, `#EFF6FF` / `#F5F9FF` for soft surfaces, and `#FFFFFF` for backgrounds. Palette tokens live in `src/app/globals.css`.

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` for local development.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_CONTACT_PHONE` | No | Optional override for the public Call/Text number. If unset, the site uses the placeholder in `src/config/site.ts`. |
| `LEAD_WEBHOOK_URL` | No | If set, validated leads are POSTed as JSON to this URL (Zapier, Make, Podio, or another inbox). If unset, the form still succeeds after validation and the lead is logged on the server. |
| `NEXT_PUBLIC_GOOGLE_REVIEWS_ENABLED` | No | Set to `true` only after the Google Business Profile is live. |
| `NEXT_PUBLIC_GOOGLE_BUSINESS_URL` | No | Public Google Business Profile URL. |
| `NEXT_PUBLIC_GOOGLE_RATING` | No | Real average rating. Leave blank rather than inventing a score. |
| `NEXT_PUBLIC_GOOGLE_REVIEW_COUNT` | No | Real review count. Leave blank rather than inventing a count. |
| `NEXT_PUBLIC_BBB_ENABLED` | No | Set to `true` only after a BBB profile exists. |
| `NEXT_PUBLIC_BBB_PROFILE_URL` | No | Public BBB profile URL. |
| `NEXT_PUBLIC_BBB_ACCREDITED` | No | Set to `true` only after BBB accreditation is confirmed. |
| `NEXT_PUBLIC_SHOW_TRUST_PLACEHOLDERS` | No | Set to `true` to preview the ready-to-connect trust cards. Development shows them automatically. Production hides unverified claims. |

The hero and footer share a white trust pill with the Google mark, gold stars, and a teal BBB badge. Until real profiles are configured, it shows “Google Reviews” with no invented review count. The BBB badge reads “Better Business Bureau.” It shows “Accredited Business” only after `NEXT_PUBLIC_BBB_ACCREDITED=true` and a live BBB profile URL are set. It never claims a fake rating or “A+ Rated.”

The hero eyebrow reads “Direct cash home buyers.” Directly under the hero, a royal-blue marquee is dedicated to “As seen on” ABC, NBC, FOX, and CBS marks. A three-card stats strip sits below that: 400+ properties closed by the team, buying homes direct since 2016, and licensed third-party escrow closings. Call and Text are separate pills that use the placeholder number in `src/config/site.ts`.

Section photography lives in `public/images/`: a bright modern home for Why Sellers Choose Us, a lived-in single-family home for the situations section, and a closing-keys image for the timeline comparison.

### Set these on Vercel

1. Open the Vercel project → **Settings** → **Environment Variables**.
2. Replace the placeholder phone in `src/config/site.ts` (`phoneDisplay`, `phoneTel`, and `phoneSms`), or set `NEXT_PUBLIC_CONTACT_PHONE` to the real business number. Redeploy after changing any `NEXT_PUBLIC_` value, because Next.js inlines it at build time.
3. Add `LEAD_WEBHOOK_URL` with the HTTPS webhook that should receive leads.
4. Add Google and BBB variables only after those profiles are real and verified.
5. Redeploy the project.

Contact email and domain live in `src/config/site.ts`:

- Email: `contact@simplisoldusa.com`
- Domain: `simplisoldusa.com`
- Placeholder phone: `(777) 777-7777` (`tel:7777777777`, `sms:7777777777`)

The As Seen On networks and optional press logos also live in `src/config/site.ts`.

## Lead form

`POST /api/lead` validates required fields (address, first name, phone, email, and property condition), ignores honeypot spam, and returns honest error codes if validation or webhook delivery fails. SMS consent is optional: the form succeeds even when the checkbox is unchecked.

## Scripts

```bash
npm run dev
npm run build
npm start
npm run lint
```
