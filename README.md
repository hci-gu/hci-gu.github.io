# hci-gu.github.io

The HCI group website is a static Next.js export. Published page content and
Contentful images are saved in this repository. Visitors and normal builds do
not call Contentful. Content changes become visible after an explicit refresh,
build, and deployment.

## Build and preview

Use Node.js 22 and pnpm 7.33.7 (the lockfile uses pnpm 7's format):

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

The build checks the snapshot and asset checksums, then writes HTML, CSS,
JavaScript, page data, and assets to `out/`. Preview at
[localhost:3000](http://localhost:3000). `pnpm dev` also reads the saved snapshot.
No credentials are needed for these commands.

English URLs remain `/people`, etc. Swedish URLs remain `/sv/people`, etc.
Thin modules in `pages/sv/` reuse the existing page components and pass the
locale to the snapshot loader. When adding a page, add its Swedish module and
update `lib/content/routes.mjs` if applicable. CMS-only slugs are enumerated from
the snapshot with `fallback: false`; unknown URLs never query the CMS.

## Refresh content

When Contentful reads are available, set `CONTENTFUL_ACCESS_TOKEN` in `.env.local`
or the shell environment, then run:

```sh
pnpm content:sync
pnpm build
pnpm test
pnpm test:static
```

The refresh retrieves published content in both languages, enumerates CMS text
page slugs with pagination, fetches the existing publication list, and downloads
referenced Contentful assets into `public/cms-assets/`. Repeated CMS requests and
asset URLs are deduplicated. A failed or partial response stops the refresh and
leaves the last successful `content/snapshot.json` untouched. There is no network
fallback during a build. The legacy `NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN` variable
is accepted only by this refresh command for existing local setups.

Commit the updated snapshot and its assets together. Assets use content hashes
and old files are retained, so an interrupted refresh cannot invalidate the
previous snapshot. Only published site data belongs in the snapshot; credentials
stay in ignored environment files.

The initial snapshot was recovered from the live site's cached page data on
20 October 2026 because Contentful returned HTTP 402. It contains all 32 CMS-backed
English/Swedish routes defined in the repository, including footers and the
publication list, plus 63 downloaded assets. No additional CMS-only URLs were
identified from the recovered content or by the site owner. Contentful's complete
slug inventory was unavailable during recovery; the next successful refresh
will enumerate it. Source metadata is recorded in the snapshot.

## Deploy

The Docker build packages `out/` into an unprivileged Nginx image listening on
port 3000. It needs no CMS secret at build time or runtime. Existing Kubernetes
Service and OpenShift Route settings can be retained. The deployment manifest
contains no Contentful environment variables.

```sh
docker buildx build --push \
  --tag registry.k8s.gu.se/appademin/hci.gu.se:2.3.4-static \
  --platform=linux/amd64 .
kubectl apply -f deploy/web.yaml
```

`deploy/nginx.conf` serves extensionless URLs and localized 404 pages. Only hashed
JavaScript and content assets receive long-lived cache headers. `/api/cms/index`
has been removed and returns 404. Browser interactions remain available; external
demo iframes and Google Fonts still use their original external hosts.

## Verification

```sh
pnpm content:check
pnpm test
CONTENTFUL_ACCESS_TOKEN= NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN= \
  NEXT_TELEMETRY_DISABLED=1 \
  NODE_OPTIONS="--require=$PWD/tests/no-network.cjs" pnpm build
pnpm test:static
```

The network-disabled build blocks external fetch/HTTP requests. The existing
Google Fonts optimization may report that it skipped its optional download;
fonts still load in the browser. The static checks verify all routes, exact
snapshot page data, local image/script files, asset responses, language metadata,
404 behavior, and the absence of ISR and blocking fallback.

The existing lint configuration has no installed ESLint toolchain; Next.js
reports this during builds. It is separate from the static export checks.
