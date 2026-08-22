# Kat Shakti Homepage

Responsive Next.js homepage built to match the Canva mock-up for [Kat Shakti](https://www.katshakti.com/).

## Stack

- Next.js 15 (App Router)
- Tailwind CSS 4
- Calendly popup for free discovery calls
- Body Love Kit email signup API (webhook / Formspree ready)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_CALENDLY_URL` — Calendly discovery call link
- `BODY_LOVE_KIT_WEBHOOK_URL` or `FORMSPREE_ENDPOINT` — email signup destination

Without an email endpoint configured, signups are logged server-side so the UI still works on staging.

## Deploy

Deployed on Vercel from the GitHub repository.
