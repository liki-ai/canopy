# Canopy – Next.js + Meta Webhook (Vercel-ready)

A minimal Next.js (App Router) project with a **Meta Lead Ads webhook** and a simple landing page.

## Quick start

```bash
pnpm i # or npm i / yarn
pnpm dev # http://localhost:3000
```

Deploy to Vercel and set environment variables:
- `META_VERIFY_TOKEN`
- `META_APP_SECRET`

Callback URL on Meta:
```
https://<your-vercel-domain>/api/meta/webhook
```

### Webhook verification
- GET: responds with `hub.challenge` when the `META_VERIFY_TOKEN` matches.
- POST: verifies `X-Hub-Signature-256` using `META_APP_SECRET` and returns `200` quickly.

### Notes
- This handler only validates + logs lead IDs. Extend it to fetch the full lead with the Page token.
- Keep API version consistent across subscriptions and Graph calls.
