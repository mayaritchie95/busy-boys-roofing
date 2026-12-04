# Busy Boys Roofing Ltd. — Website

Modern, accessible, SEO- and AI-optimized static website for
**Busy Boys Roofing Ltd.** — roofing, gutters, and sheet metal across
Metro Vancouver and the Fraser Valley since 1994.

Designed & developed by [Page Pros](https://pagepros.io).

## Structure

- `index.html` — Home
- `about.html`, `services.html`, `service-areas.html`, `financing.html`,
  `reviews.html`, `projects.html`, `contact.html`
- `services/` — individual service pages (residential, commercial,
  institutional, gutters, sheet-metal, skylights)
- `privacy-policy.html`, `terms-of-use.html`, `accessibility.html`, `404.html`
- `css/style.css`, `js/main.js`, `assets/` (favicon, OG image, logos)
- `sitemap.xml`, `robots.txt`, `llms.txt`, `site.webmanifest`

No build step — it's plain static HTML/CSS/JS. Open `index.html` locally,
or deploy the folder as-is.

## Deploying with GitHub Pages

1. Repo **Settings → Pages**.
2. Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Save. The site publishes at `https://mayaritchie95.github.io/busy-boys-roofing/`
   (or your custom domain — add a `CNAME` file with `busyboysroofing.com`).

> Note: the canonical URLs and sitemap use `https://busyboysroofing.com`.
> They're correct for the live domain. On the github.io preview URL the
> absolute `/` paths still work because the site is served from the repo root
> via `.nojekyll`.

## Contact form

The estimate form uses a `mailto:` fallback by default. For real lead
delivery to **info@busyboysroofing.com**, point each `<form action="#">`
to a form backend (Formspree, Netlify Forms, or your host's mailer).
Field names are already set up. A honeypot + client-side validation are included.
