# Google Search Console Setup

NozzleNote by BMR is verified in Google Search Console as a **Domain property** for `nozzlenote.com`. A domain property covers `http` and `https`, `www` and non-`www`, and every subdomain under a single verification.

## What the repository provides

- `astro.config.mjs` registers `@astrojs/sitemap` with `site` set to `https://nozzlenote.com`.
- The build writes `dist/sitemap-index.xml` and `dist/sitemap-0.xml`.
- The sitemap `filter` excludes the preliminary legal routes, which render `noindex` through `LegalLayout.astro`:
  - `/license-terms/`
  - `/manufacturer-disclaimer/`
  - `/privacy/`
  - `/refund-policy/`
  - `/terms/`
- `public/robots.txt` allows all crawlers and points to `https://nozzlenote.com/sitemap-index.xml`.

Adding a page under `src/pages/` puts it in the sitemap automatically. A new `noindex` page must also be added to `noindexPaths` in `astro.config.mjs`, otherwise Search Console reports a submitted URL that is blocked from indexing.

## One-time verification

1. Open <https://search.google.com/search-console> and choose **Add property → Domain**.
2. Enter `nozzlenote.com` without protocol or `www`.
3. Copy the `TXT` record Google shows, in the form `google-site-verification=...`.
4. In the DNS zone for `nozzlenote.com`, add a `TXT` record on the root host (`@`, or the blank/apex name, depending on the provider). Do not replace the existing `A`/`AAAA` records that point to GitHub Pages.
5. Wait for DNS propagation, then click **Verify**.

Keep the `TXT` record in place permanently. Removing it un-verifies the property.

Check propagation before retrying a failed verification:

```bash
nslookup -type=TXT nozzlenote.com 8.8.8.8
```

## Sitemap submission

After the site is deployed with the sitemap in place, open **Indexing → Sitemaps** in Search Console and submit:

```text
sitemap-index.xml
```

Google reads `sitemap-0.xml` through the index file. Submitting the child sitemap separately is unnecessary.

## Recommended property settings

- **Settings → Associations**: link the GA4 property described in `docs/analytics-setup.md` so Search Console queries appear in GA4 reports.
- **Settings → Users and permissions**: keep owner access on an account that will outlive the launch.

## Local validation

Confirm the sitemap is generated and excludes the legal routes:

```bash
npm run build
rg -n "<loc>" dist/sitemap-0.xml
```

The output should list the public routes and none of the five `noindex` legal routes.

Confirm the deployed files are reachable after a release:

```bash
curl -sS https://nozzlenote.com/robots.txt
curl -sS https://nozzlenote.com/sitemap-index.xml
```

## Launch-hold note

`docs/launch-hold.md` keeps the site in maintenance-light mode. Making the site discoverable in search means visitors can arrive while the desktop app is still moving through Open Beta, so the download, pricing, and beta pages must keep stating the current availability accurately.

## Working copy

The canonical working copy of this repository is `A:\16_GitHub_Repos\Produtos_BMR\bmr-printcare-site`. Do not work from a copy under OneDrive: the sync layer churns on `node_modules` and made a full build take minutes instead of seconds.
