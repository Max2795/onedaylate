# One Day Late

A static news site. Every morning one new page sums up the day before:
world, politics, markets, tech and AI, science, culture and sport, and what
was trending online (Reddit, X, Hacker News). Each page tells the day as one
story, in a design built around that day's biggest story, and ends with a
conclusion. All site content is in English.

The owner writes in Ukrainian: reply in Ukrainian.

## Structure

- `index.html`: start page and archive (night-blue "dawn wall": rising sun,
  tear-off calendar, days as posters in their own colours).
- `days/YYYY-MM-DD/`: one self-contained folder per day (`index.html`,
  `page.css`, `page.js`, `tokens.css`, `base.css`).
- `days.js`: list of days, newest first. The archive and prev/next links read it.
- `shared/nav.js`: prev/next links on day pages.
- `favicon.svg`: tab icon.
- `shared/site.js`: switches for statistics (GoatCounter) and the email
  sign-up (Buttondown); empty values keep them off.
- `scripts/make-og.sh DATE`: renders the day's share card `days/DATE/og.png`
  from `docs/og-day.html`, and the Instagram card `ig.jpg` from
  `docs/ig-day.html`. `scripts/build-feed.mjs`: the feed, built on deploy.
- `scripts/post-social.mjs`: posts each new day to X and Instagram after
  deploy (`.github/workflows/social.yml`); off until its secrets are set.
- `docs/DAILY.md`: step-by-step for adding a day. Follow it.
- `docs/DESIGN.md`: the approved design brief.
- `docs/`, `.claude/`, `.impeccable/` are working files: never deploy them.

No build step. Preview: `python -m http.server 4173 --bind 127.0.0.1`, then
open `http://localhost:4173`.

## Every new day

1. Research the day before across all desks; note where sources disagree.
2. Pick a visual world that fits the day. It must not repeat a recent theme,
   palette or typeface (check `days.js`). Rich, detailed animation is the point
   of the site, always with a reduced-motion fallback and content visible
   without scripts.
3. Required parts: opening, the day in brief, the desks, Trending, numbers,
   **conclusion last**, then sources with links.
4. Add the entry at the top of `days.js`, and update the plain fallback markup
   in `index.html` (`latest-btn`, `leaf-day`, first `wall` item).
5. Check at desktop and phone width (no sideways scroll, no console errors).

## Writing rules

- Plain words, short sentences. Explain jargon in the same breath.
- Humour where it fits, never about deaths, disasters, disease or war; those
  stories are told straight in calmer styling.
- Never invent numbers, quotes or claims about what people said online.
  If sources disagree, say so. Double-check names and figures in the
  original articles, not only search summaries.
- Summaries in our own words. At most one short direct quote per page.
  No outlet logos or photos. Every story links to its sources.
- Markets are closed at weekends: use Friday's close and say so.
- When a page covers Anthropic or Claude, keep the note in the sources block
  that the text is written with Claude.
- Copy: no en dashes, typographic quotes, no labels in tracked capitals.

## Decisions already made

- Name: One Day Late (renamed from "The Day Before" because of a trademark
  held by a calendar app). Planned domain: onedaylate.com.
- The 19 December 2026 page ("Opening Night") is approved: do not change its design.
- The start page lists topics, not outlet names.
- Hosting plan: GitHub Pages on the owner's personal account, then an email
  subscription for new pages.
