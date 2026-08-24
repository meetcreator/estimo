# Estimo — Renovation cost estimator

An instant, itemized renovation cost estimate for Indian homeowners: what a
renovation should cost, who to hire, and what red flags to watch for. Built for
HACKHAZARDS '26.

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Zod

The cost engine is a **deterministic pricing model** (see `lib/pricing.ts`) —
no external API key, no LLM call, no network dependency. It runs entirely on
the server from real Indian city-tier and renovation-tier benchmark rates.
This was a deliberate choice: it means the demo can never fail from a rate
limit, a missing key, or a flaky connection.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000 — no environment variables or setup needed.

## Structure

```
app/
  page.tsx              landing page
  estimate/page.tsx      the tool (multi-step form + results)
  about/page.tsx          methodology page
  api/estimate/route.ts   validates input, returns a computed estimate
components/
  header.tsx, footer.tsx
  estimate-form.tsx       3-step form (client component)
  estimate-results.tsx    results, styled as a "site estimate slip"
  ui/                     button, field, input, select, textarea, checkbox
lib/
  schema.ts               Zod schemas (shared client/server types)
  pricing.ts               the estimation logic
```

## Deploy

Push to a GitHub repo and import it at vercel.com/new — Vercel's free tier
requires no credit card and needs zero configuration for this project.
