# Las Vegas Real Estate — TikTok Lead Landing Page

A production-ready Next.js 14 (App Router, TypeScript, Tailwind) landing
page built to convert TikTok paid-ad traffic into real estate leads.

Positioning: Las Vegas real estate for buyers, sellers, and people
relocating — upscale and trustworthy without reading as luxury-only.

## What's included

- Mobile-first hero (Name → Phone → Email → CTA) above the fold, agent
  identity + license visible near the hero, not just the footer
- Server-side validation (Zod), honeypot, minimum-fill-time check, and
  a lightweight per-IP rate limit — no CAPTCHA
- `POST /api/lead`: stores leads in Supabase, emails a notification via
  Resend, never leaks backend errors to the visitor
- UTM + `?campaign=` capture on every submission
- One-time TikTok/Meta/GA lead-conversion event, fired only after a
  confirmed, legitimate submission (see `components/LeadForm.tsx`)
- Full Privacy Policy and Terms of Use templates (legal review still
  needed — see disclaimers in each page)
- Local image placeholders (no external stock URLs) and a generated
  Open Graph image

## BEFORE LAUNCH

- [ ] Add final agent display name — `lib/agent.ts` → `name`
- [ ] Add exact brokerage name — `lib/agent.ts` → `brokerage`
      (currently `[BROKERAGE NAME — REQUIRED BEFORE LAUNCH]`)
- [ ] Add professional headshot — replace `public/images/agent-headshot.jpg`
- [ ] Add hero/property photography — replace `public/images/hero-home.jpg`
      and `public/images/las-vegas-lifestyle.jpg`
- [ ] Confirm license S.0205210 — already set in `lib/agent.ts`
- [ ] Confirm phone 702-601-1851 — already set in `lib/agent.ts`
- [ ] Confirm email devonjanderson@kw.com — already set in `lib/agent.ts`
- [ ] Add Instagram/TikTok URLs — `lib/agent.ts` → `social` (leave blank
      to keep an icon hidden)
- [ ] Connect Supabase (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`)
- [ ] Connect Resend (`RESEND_API_KEY`, `LEAD_NOTIFICATION_FROM`)
- [ ] Enter notification email (`LEAD_NOTIFICATION_EMAIL`)
- [ ] Add TikTok Pixel ID (`NEXT_PUBLIC_TIKTOK_PIXEL_ID`)
- [ ] Add Meta Pixel ID if used (`NEXT_PUBLIC_META_PIXEL_ID`)
- [ ] Add GA Measurement ID if used (`NEXT_PUBLIC_GA_MEASUREMENT_ID`)
- [ ] Review Privacy Policy with counsel — `app/privacy/page.tsx`
- [ ] Review Terms of Use with counsel — `app/terms/page.tsx`
- [ ] Test a form submission end to end (see below)
- [ ] Verify the lead appears in Supabase
- [ ] Verify the notification email arrives
- [ ] Verify the TikTok conversion event fires once (TikTok Pixel Helper
      browser extension, or Events Manager test tool)
- [ ] Test on an actual mobile phone, not just a resized browser
- [ ] Deploy the production build to Vercel
- [ ] Test the live production URL end to end

## Setup

1. **Agent info.** Almost everything personal lives in one file:
   `lib/agent.ts`. Name, brokerage, license, phone, and email are used
   everywhere (nav, hero, personal-connection section, footer) from
   this single source — update it once and it updates the whole site.

2. **Notification email.** In `.env` (copy from `.env.example`):
   ```
   LEAD_NOTIFICATION_EMAIL=you@yourdomain.com
   ```

3. **Email service (Resend).**
   - Create an account at resend.com and verify a sending domain
   - Create an API key → `RESEND_API_KEY`
   - Set `LEAD_NOTIFICATION_FROM` to a verified sender address

4. **Database (Supabase).**
   - Create a project at supabase.com
   - Run `supabase/schema.sql` in the SQL Editor
   - Project Settings → API → copy the Project URL and the
     **service_role** key into `SUPABASE_URL` and
     `SUPABASE_SERVICE_ROLE_KEY`
   - The service role key is only ever read server-side inside
     `app/api/lead/route.ts` — never expose it to the client

5. **Deploy to Vercel.**
   - Push to a GitHub repo, import at vercel.com/new
   - Add every variable from `.env.example` in Vercel's Environment
     Variables settings
   - Deploy — Next.js is auto-detected, no extra config needed

6. **Pixels.** Set `NEXT_PUBLIC_TIKTOK_PIXEL_ID` /
   `NEXT_PUBLIC_META_PIXEL_ID` / `NEXT_PUBLIC_GA_MEASUREMENT_ID` in
   Vercel's environment variables. Each script only loads if its ID is
   set. The lead-conversion event (TikTok `SubmitForm`, Meta `Lead`,
   GA `generate_lead`) fires once per successful submission from
   `components/LeadForm.tsx` — never on validation failure, API
   failure, or spam rejection.

7. **Test a submission.**
   ```bash
   npm install
   cp .env.example .env   # fill in the values above
   npm run dev
   ```
   Visit `http://localhost:3000/?campaign=summerlin-buyers&utm_source=tiktok`
   to confirm campaign/UTM capture, submit the form, then check:
   Supabase → Table Editor → `leads`, and your notification inbox.
   Resubmitting the same email within 5 minutes should succeed
   silently without a duplicate row or a second email.

## Local development

```bash
npm install
npm run dev
```

## A note on this build

This project was assembled in a sandboxed environment without network
access, so `npm install` / `npm run build` could not be executed here
to produce a green build log. Every file was written and manually
reviewed for correct imports, types, and JSX; run
`npm install && npm run build` yourself as the final pre-deploy check
(also listed above), and treat that as the real confirmation the
project compiles cleanly.

## Design notes

Palette: warm ivory (`#FAF7F1`) background, charcoal (`#2B2825`) text,
sand (`#E4D5BE`) and muted champagne-gold (`#B08D57`) accents used
sparingly. Display type is Fraunces (headlines only); body/UI type is
Inter. The thin ridge-line motif recurring as a section divider is a
quiet nod to the valley's Spring Mountains backdrop — subtle enough to
avoid reading as Western or casino-themed. Update or remove it in
`components/RidgeLine.tsx` if your brand direction shifts.
