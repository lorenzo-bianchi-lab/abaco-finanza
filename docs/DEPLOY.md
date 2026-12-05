# Deployment: GitHub Pages and Cloudflare Pages

The same code builds for two hosts. Three environment variables, read by
`deploy.config.mjs`, select the address and the hosting text:

| Variable | GitHub Pages (default) | Cloudflare Pages on a custom domain |
|---|---|---|
| `SITE_URL` | `https://lorenzo-bianchi-lab.github.io` | `https://<your domain>` (origin only, no path) |
| `SITE_BASE` | `/abaco-finanza` | `/` |
| `HOSTING` | `github-pages` | `cloudflare-pages` |

With no variables set, the build is the GitHub Pages one, exactly as before. `HOSTING`
switches the hosting paragraphs of the privacy policy and the cookie policy (section 5 of
the privacy policy also gains the Cloudflare transfer paragraph). `public/_headers`
(security and cache headers) and `public/_redirects` (`/newsletter/` → `/follow/`) are
read by Cloudflare Pages and ignored by GitHub Pages.

## Current Setup (December 5, 2026)

- **Cloudflare Pages project `abacists`** in the Cloudflare account that owns the domain
  `abacists.com` (registered December 5, 2026). Default address:
  https://abacists-a6a.pages.dev; production address: https://abacists.com (custom domains
  `abacists.com` and `www.abacists.com`, active since December 5, 2026). It is a *direct upload* project, created with
  `wrangler pages project create abacists --production-branch main --force`: it is **not**
  connected to GitHub, so pushing to `main` does not update it. To publish a new version:

  ```bash
  SITE_URL=https://abacists.com SITE_BASE=/ HOSTING=cloudflare-pages npm run build
  npx wrangler@4 pages deploy dist --project-name abacists --branch main
  ```

- Wrangler must be logged in (`npx wrangler@4 login`) to that account. If it was logged in to
  another account before, delete `node_modules/.cache/wrangler/` first: Wrangler caches the
  account ID there and would otherwise deploy to the old account.
- An earlier test project, also named `abacists` (https://abacists.pages.dev), sits in the
  owner's other Cloudflare account, next to the owner's other sites. It is no longer used and
  can be deleted from that account.
- Without `--force`, recent Wrangler versions hand Pages commands over to Cloudflare
  Workers and try to convert the project into a Worker (adapter, `wrangler.jsonc`, config
  changes). Do not accept that conversion: this site is static and the policies describe
  Cloudflare Pages.
- The repository variable `NEW_SITE_URL` is set to `https://abacists.com`: on every push the
  GitHub workflow still runs the editorial checks and the link check, then publishes only
  redirects on the old github.io address (step 5 below).

## Moving to Cloudflare Pages with a Custom Domain

Steps marked **(owner)** need the owner's account, payment or authorization.

### 1. Buy the domain (owner)

Buy it from Cloudflare Registrar (Domain Registration → Register Domains). Not every
extension is sold there: if the one you want (for example `.it`) is not, buy it from
another registrar and add it to Cloudflare as a site, pointing the registrar to
Cloudflare's nameservers.

### 2. Create the Pages project (owner)

Workers & Pages → Create → Pages → connect the GitHub repository
`lorenzo-bianchi-lab/abaco-finanza` (this grants Cloudflare read access to the repo).

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variables | `NODE_VERSION` = `24`, `SITE_URL` = `https://<your domain>`, `SITE_BASE` = `/`, `HOSTING` = `cloudflare-pages` |

Every push to `main` then publishes the site on Cloudflare too. The GitHub workflow keeps
running the editorial checks, the link check and the GitHub Pages deploy.

### 3. Connect the domain (owner)

In the Pages project: Custom domains → Set up a custom domain → enter the domain. If you
want both `example.com` and `www.example.com`, add the one you chose as `SITE_URL` and
redirect the other to it (Rules → Redirect Rules), so that each page has one address.

### 4. Keep the privacy promises (owner)

The privacy and cookie policies state that Abacists sets no cookies and adds no scripts.
Leave these Cloudflare features **off** for the domain:

- Web Analytics (Pages project and zone) and Zaraz: they add scripts;
- Bot Fight Mode, challenges, rate-limiting rules by visitor, load balancing, Always Online
  and Waiting Room: they set cookies (Cloudflare's own list:
  https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/);
- Rocket Loader and Email Address Obfuscation: they rewrite the pages and inject scripts.

If one of them ever has to be turned on, update the cookie policy first.

### 5. Turn the old address into redirects (done on December 5, 2026)

Once the new domain works: GitHub repository → Settings → Secrets and variables →
Actions → Variables → New repository variable `NEW_SITE_URL` = `https://<your domain>`.
Then re-run the "Deploy to GitHub Pages" workflow (Actions tab). From then on the
github.io address only redirects: each old page sends readers to the same path on the new
domain, other paths are mapped by `404.html`, and `rss.xml` keeps working with links to
the new domain (`scripts/redirect-site.mjs`).

### 6. Update the project records

Ask for (or make) these edits once the domain is live: the site address in `README.md`,
`CLAUDE.md` and the reports; `docs/ROADMAP.md` (dedicated domain ✅). `robots.txt` becomes
effective automatically, since it is now served at the domain root.

### 7. Search engines (optional, owner)

Add the domain to Google Search Console and Bing Webmaster Tools (verification through a
DNS TXT record on Cloudflare) and submit `https://<your domain>/sitemap-index.xml`.

## A Professional Email Address

The owner's decision of December 3, 2026 is that GitHub issues are the only contact
channel. Publishing an address changes that decision, so it needs the owner's go-ahead.

- **Receiving only (free):** Cloudflare Email Routing (Email → Email Routing) forwards an
  address such as `redazione@<your domain>` to an existing mailbox, after you confirm that
  mailbox. (owner)
- **Sending from that address as well:** this needs a mailbox service that supports custom
  domains (paid plans are common; check current prices). Its setup adds DNS records (MX,
  SPF, DKIM) on Cloudflare. (owner)

Then, in `src/site.config.ts`:

```ts
contactEmail: 'redazione@<your domain>',
emailProviders: [
  { name: 'Cloudflare Email Routing', privacyUrl: 'https://www.cloudflare.com/privacypolicy/' },
  { name: '<mailbox provider>', privacyUrl: '<its privacy policy URL>' },
],
```

The contact page and the privacy policy pick this up (contact by email, a section on
emails received, a 12-month retention default, transfers). Also set `updatedAt` on the
privacy policy and the contact page to that day, and record the decision in `CLAUDE.md`.
