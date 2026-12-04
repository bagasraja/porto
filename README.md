# bagasraja — Developer & builder

A static Next.js portfolio that displays public repositories from GitHub in the visitor’s browser.

## Run locally

Requires Node.js 22.14.0 or later.

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
```

Next.js exports the site to `out/`. The repository index uses GitHub’s unauthenticated public API; if the API is unavailable or rate-limited, visitors can still open the GitHub profile directly.

## Deploy to Cloudflare Pages

Connect this GitHub repository to Cloudflare Pages with these build settings:

- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Root directory:** `/`
- **Environment variable:** `NODE_VERSION` = `22.14.0`

After the first deployment, add your domain under the Pages project’s **Custom domains** settings. Pages serves the static export directly; a Cloudflare Tunnel is not required.
