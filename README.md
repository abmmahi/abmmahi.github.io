# ABM MAHI — Portfolio Website

Multi-page portfolio for **ABM MAHI** (security expert, writer, social media
manager) with a git-based admin dashboard, so all content can be managed
without touching code.

- **Live site (current, untouched by this build):** https://abmmahi.online
- **This codebase:** the new site, built locally first. Nothing here is
  deployed until the owner approves the deployment checklist below.

![ABM MAHI](public/images/og.png)

## Stack — and why

| Piece | Choice | Why |
|---|---|---|
| Site generator | [Astro](https://astro.build) (static) | Real multi-page URLs, fast on mobile, content collections with type-safe frontmatter, zero JS by default |
| Admin dashboard | [Sveltia CMS](https://github.com/sveltia/sveltia-cms) at `/admin` | Git-based: saving commits Markdown/JSON to this repo, so writing is backed up in GitHub, hosting stays free, no database/server to maintain |
| Styling | Hand-written CSS (`src/styles/global.css`) | No Tailwind Play CDN (a dev-only runtime), no loader, one shared stylesheet, AA-contrast dark navy + cyan/purple |
| Hosting (planned) | GitHub Pages + custom domain | Domain is already connected; GitHub Actions builds on every save (≈2–3 min to go live) |

Hero concept: **"Verified Orbit"** — a still portrait
(owner photo integrated in Step 3; replaceable in Site settings), a thin orbit ring with one
node that settles at a shield/check point, name overlapping the frame, role
caption cycling Security → Writing → Visual Stories. Entrance plays once per
session; `prefers-reduced-motion` and mobile fallbacks included. Inner pages
carry only a tiny node+arc motif. Inspiration only (labbrow.com,
nusaibabintemamun.com) — no copied design, text or assets.

## Pages

`/` Home · `/about/` · `/services/` · `/projects/` (+ detail) ·
`/experience/` · `/achievements/` (+ detail per achievement) ·
`/blog/` (+ post pages, latest 4 on Home) · `/music/` (hobby) ·
`/recognition/` (IMDb / Knowledge Panel / Wikidata) · `/contact/` ·
`/privacy/` · `/terms/` · custom `404`. HoverRay URLs
(`/hoverray-privacy.html`, `/hoverray-support.html`) are kept as migration
placeholders so extension-store links keep working.

## Run locally

```bash
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Admin dashboard guide (for ABM MAHI)

1. Go to `https://abmmahi.online/admin/` (after deployment) and sign in with GitHub.
2. **Blog posts** — write in Bangla or English, add cover photo, category,
   paste a YouTube/Facebook/Instagram/Spotify link in *Embed link*, keep
   *Draft* on until ready, then publish. It appears on the blog and homepage
   in about 2–3 minutes. Facebook posts do not auto-sync (Meta restriction) —
   post here separately, embed links when you want.
3. **Projects / Achievements / Experience / Skills / Music** — add, edit or
   remove entries, upload photos/screenshots/certificates. Each achievement
   gets its own page with the full story you write.
4. **Site settings** — portrait photo, email, Telegram/WhatsApp, socials,
   homepage stats, CV link. Upload the CV PDF (e.g. to `public/CV/`) and paste
   its path (`/CV/ABM-MAHI-CV.pdf`) to show the Download CV button.
5. Delete the clearly marked sample blog post and placeholder projects when
   your real content is in. Honest statuses only: unreleased apps stay
   "Upcoming" / "Completed — not released"; OrveXis Media stays a vision;
   no client names/screenshots/testimonials anywhere.

Uploaded images land in `public/images/uploads/`. Prefer WebP/AVIF, resized
(hero ≈ 880px wide, covers ≈ 1200px) — the site serves them as-is.

## Content map

```
src/content/blog/          Markdown posts (draft/sample flags supported)
src/content/projects/      Extensions, apps, OrveXis vision
src/content/achievements/  Certificate + full story per entry
src/content/experience/    Experience, education, vision
src/content/skills/        Skill chips
src/content/music/         Hobby tracks/recitations with embeds
src/data/site.json         Site settings (edited via dashboard)
public/admin/              Dashboard (index.html + config.yml)
public/CNAME               abmmahi.online
.github/workflows/         Deploy workflow — prepared, NOT activated
```

## Deployment checklist (owner permission required for every step)

Nothing below has been done. Each step needs the owner's explicit approval:

1. **Back up the current site** (branch or copy of the current repo state).
2. Copy the real HoverRay privacy/support page content into
   `public/hoverray-privacy.html` / `public/hoverray-support.html`
   (currently placeholders; store listings may link to these URLs).
3. Review the draft Privacy/Terms pages; upload CV. (Portrait photo added in Step 3.)
4. **Push this code to GitHub** (`abmmahi/abmmahi.github.io`) — replaces the
   one-page site; `readme.html`, orphan `blog.html` and dead images go away
   with it.
5. **GitHub Pages settings:** switch source to *GitHub Actions* so
   `.github/workflows/deploy.yml` builds Astro; confirm custom domain
   `abmmahi.online` and *Enforce HTTPS*. No DNS change should be needed if
   the domain already points at GitHub Pages — verify before touching DNS.
6. **CMS auth:** configure Sveltia CMS GitHub sign-in (OAuth app or personal
   access token) so only the owner can use `/admin`.
7. After go-live: check every page, `/admin` publish flow (expect ~2–3 min),
   share preview (OG image), Search Console sitemap
   (`/sitemap-index.xml`), and that HoverRay URLs still resolve.

## Licence

© ABM MAHI. All rights reserved. Content, writing, music and images belong
to the owner unless stated otherwise.
