# Beyond BARS Coaching — Claude Instructions

This is a static Astro site for [beyondbarscoaching.org](https://beyondbarscoaching.org), a 501(c)(3) nonprofit. Vanessa Ragains (founder) collaborates with Claude to make content changes. New blog posts and edits go through PRs before deploying.

## Architecture

- **Framework:** Astro v5, fully static output
- **Hosting:** GitHub Pages, auto-deployed from `main` via `.github/workflows/deploy.yml`
- **Blog:** Astro content collections — one `.md` file per post in `src/content/blog/`
- **Styles:** Single `src/styles/global.css` with CSS custom properties; brand color `#ae97c9`

## Key conventions

**Blog URL slugs are sacred.** All 41 posts live at `/blog/f/<slug>` and must stay there — these URLs are shared externally. The `.md` filename becomes the slug, so it must match the original exactly (including emoji and special characters if applicable).

**Local images only.** No `img1.wsimg.com` or `wsimg.com` URLs in committed files — these are the GoDaddy CDN and will break once the subscription is cancelled. Images belong in `public/img/`, PDFs in `public/downloads/`.

**GA4.** The real Measurement ID is set in `src/layouts/BaseLayout.astro`.

## Adding a blog post

1. Create `src/content/blog/<slug>.md` with frontmatter:
   ```yaml
   ---
   title: "Post Title"
   description: "One sentence for listings/SEO."
   pubDate: 2024-06-01
   heroImage: /img/blog/<slug>/hero.jpg   # optional
   ---
   ```
2. If there are images, add them to `public/img/blog/<slug>/`
3. Open a PR; merge deploys automatically

## Editing pages

Pages are in `src/pages/`. Shared chrome is in `src/layouts/BaseLayout.astro` (head, nav, footer) and `src/components/` (Nav.astro, Footer.astro). Design tokens are in `src/styles/global.css`.

## Open items (as of initial scaffold)

These are TODOs that require input from Vanessa before the site is fully launch-ready:

| Item | File to update |
|---|---|
| Podbean embed snippet | `src/pages/podcast.astro` |
| Apple Music playlist URL | `src/pages/playlist.astro` |
| Givebutter URL — CREW Partnership | `src/pages/💛-choose-your-impact.astro` |
| Givebutter URL — Tech/Ops | `src/pages/💛-choose-your-impact.astro` |
| Givebutter URL — Workbook stock | `src/pages/💛-choose-your-impact.astro` |
| (done) Club sign-up form is set as JOIN_FORM_URL in src/pages/join-the-club.astro and the Join CTA on sober-rebel-club.astro | n/a |

## Pre-launch tasks (run once, before GoDaddy is cancelled)

1. **Blog migration:** `npx playwright install chromium && node scripts/migrate-blog.mjs`
   Scrapes all 41 posts from the live site, writes `.md` files to `src/content/blog/`, and downloads images to `public/img/blog/`.

2. **Assets from GoDaddy CDN:** Download the 9 PDFs and all site images (logo, OG image, board photos, Choose Your Impact card images) from `img1.wsimg.com` and commit them to `public/downloads/` and `public/img/`.

3. **Delete the placeholder post** at `src/content/blog/placeholder.md` once real posts are migrated.

## Sober Rebel Club meetings (calendar-driven)

- The Meetings row on `src/pages/sober-rebel-club.astro`, the top countdown bar, and `/join-the-club` are fed by one public Google Calendar (the ID, the referrer-restricted API key and the club-event filter live in `src/lib/clubEvents.ts`; do not copy the key into docs or other files). The countdown bar is `src/components/Countdown.astro`, on the home page and the Club page.
- **Only club events are shown.** `isClubEvent()` matches titles containing check-in, journal, sober rebel, rebel flow, reflect, seasonal recovery, women's meeting and voices of recovery (hybrid meetings, shown with a Hybrid tag), or starting with `Virtual:` / `In person:`. The online `BBC Cohort` also shows (its links go to `/cohorts`, not `/join-the-club`). Other events on that calendar (for example `BBC @ …` partner sessions) are intentionally ignored. Name new club events so they match. A 🚫 or "canceled" in a title hides that date.
- Cards show only title, day, time, and length. **Never show locations or meeting links**; member safety depends on it. Real addresses and Meet links must not be in public calendar events. **One exception (Vanessa's decision, 2026-12-27):** special open-house events that Vanessa names may have a direct Meet link, listed in `OPEN_EVENTS` in that page's script (one title and date each; the card shows a "Click To Join!" button until the event ends). Attendees are asked to register afterwards. Never add one without Vanessa asking, and remove past entries.
- Card artwork is in `public/img/meetings/` (`checkin`, `journal`, `meal`, `flow`, `cohort`, `club`, `mood`, `nye` .svg), chosen by `meetingType()` from the title. Join Now (while live) goes to `/join-the-club`; other cards offer Add to Calendar.
- `/calendar` is the "See All" page and uses the Google Calendar embed, which shows everything on the calendar. It is only club-only once non-club events are moved to a private calendar.
- The API key only works on beyondbarscoaching.org, so the calendar data does not load on localhost (403 in the console is expected).

## Org reference

- 501(c)(3) EIN: #33-1514564
- Contact: Text (650) 307-6592 | Vanessa.Ragains@gmail.com
- Social: Instagram @beyondbarscoaching | LinkedIn /in/vanessaragains/ | YouTube @vanessaragains
- Board: Vanessa Ragains (President), Jessie Keck (Treasurer), Seerat Uppal (Board Director, Finance & Strategy)
