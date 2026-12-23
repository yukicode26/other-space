# Cloudflare Workers deployment

Status: prepared, not deployed. OTHER SPACE is published as static assets only: no Worker script, bindings, runtime variables or secrets.

## Dashboard settings

Workers & Pages → Create → import `yukicode26/other-space`. Create a **Worker**, not a Pages project.

| Setting | Value |
| --- | --- |
| Worker name | `other-space` (must match `name` in `wrangler.jsonc`) |
| Production branch | `main` |
| Root directory | leave empty (repository root) |
| Build command | `npm run build` |
| Deploy command | `npx wrangler@4.177.0 deploy` |
| Builds for non-production branches | Off (Settings → Build → Branch control) |
| Build variables and secrets | none |
| API token | the token Cloudflare generates |
| Node.js | 24, read from `.nvmrc` |

[wrangler.jsonc](../wrangler.jsonc) sets the rest: assets from `./dist`, single-page-application fallback, `workers.dev` on, version preview URLs off. Once connected, every push to `main` deploys, independently of GitHub Actions CI.

## What is published

Only `dist`: `index.html`, `other-space.svg` and the hashed files in `/assets`. Explorations, artwork masters, documentation and Storybook are never copied there. [public/.assetsignore](../public/.assetsignore) withholds the unused starter icons `favicon.svg` and `icons.svg`, which remain in the repository. [public/_headers](../public/_headers) defines the response headers and is not itself served.

## Known behaviour

- Unknown addresses show the approved Not Found page with HTTP **200**, not 404. This is how Cloudflare's SPA fallback works; a true 404 status would need a Worker script.
- The Content Security Policy allows same-origin files only. External analytics, fonts, embeds or inline scripts will be blocked until the policy is changed.
- Files use Cloudflare's default revalidating cache. Long-lived caching of `/assets/*` is deliberately omitted: the SPA fallback could answer a missing hashed file with HTML, which browsers would then keep.

## Check after the first deployment

1. Load and refresh `/`, `/exhibitions/borrowed-weather`, `/artworks` and an unknown address.
2. Run `curl -sI https://<deployed-host>/` and confirm the headers in `public/_headers`.
3. Confirm `/favicon.svg` and `/_headers` return the HTML page, not the files.
4. Confirm the browser console has no CSP errors and the telephone and cloud controls work.

To undo a release, use the Worker's Deployments page to roll back to an earlier version.
