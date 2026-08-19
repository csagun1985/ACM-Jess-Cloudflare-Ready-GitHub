# ACM Jess Profile - Cloudflare deployment

This repository is ready for deployment to Cloudflare Workers through GitHub.

## Cloudflare build settings

- Build command: `npm ci && npm run build`
- Deploy command: `npx wrangler deploy`
- Node.js version: `22.13.0` or newer
- Root directory: `/`

## Local verification

```bash
npm ci
npm run build
npx wrangler deploy --dry-run
```

The website entry point is `/` and redirects to the complete static page at
`/site/index.html`.
