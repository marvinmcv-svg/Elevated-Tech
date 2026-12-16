# Elevated Tech: project instructions

## Deployment (standing instruction from Marvin)

**Always deploy after pushing, without asking.** The site now runs on **Cloudflare Workers** (Vercel is disabled).

- Worker: `elevated-tech` on account `17f77489683dc7bd09fdb89cd6738412` → https://elevated-tech.marvinmcv.workers.dev
- D1: `elevated-tech-bookings` (`e89af282-a59a-47d5-bf11-d289e84299ed`), bound as `DB`. Config in `wrangler.jsonc`.
- Deploy with the `cloudflare-deploy` skill: mint a short-lived token through the Cloudflare connector, run `npm run deploy` with `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` set, then revoke the token. Never ask for a token.
- After deploying, check the live URL returns 200 on `/es`, `/en`, `/es/proyectos` and `/es/contacto`.
- If a build fails, read the logs, fix, push again.

## Before pushing

```bash
npm run typecheck && npm run lint && npm run build
```

See README.md for the architecture overview and the launch placeholder checklist.
