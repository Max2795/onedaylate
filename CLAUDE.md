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
2. Find a concept for the day, not only a look (see "Every page is different"
   below). It must not repeat a recent concept, page shape, palette or
   typeface (check `days.js` and the last three pages).
3. Required content: every desk, Trending, the key numbers, **the conclusion
   last**, then sources with links. The shape that holds them is free.
4. Add the entry at the top of `days.js`, and update the plain fallback markup
   in `index.html` (`latest-btn`, `leaf-day`, first `wall` item).
5. Check at desktop and phone width (no sideways scroll, no console errors).

## Reading comes first

The design never gets in the way of the news (owner's rule, 21 Dec 2026).

- Body text is at least 18px, with strong contrast against a calm background,
  and lines of about 60 to 75 characters.
- Text never sits over a busy or moving background, and no animation hides,
  delays or moves text that someone is reading. It can all be read at once.
- Display type and effects belong to headings and decoration, not to
  paragraphs.
- Ask at the end: could someone read the whole page quickly on a phone
  without waiting for anything? If not, simplify.

## Every page is different

Pages must differ in concept and structure, not only in colour and animation
(owner's rule, 21 Dec 2026). There are no fixed design rules: invent something
new that fits the news.

- Change the shape of the page, not just its skin. The day could be a front
  page, a single long read, a timeline by the hour, a letter, a Q and A, a
  ticker, a field notebook, a map, a programme, a report card, a set of
  cards, and so on. Pick what fits the story, and never the same shape as the
  last few days.
- The opening, "the day in brief", the desks, Trending and the numbers do not
  need their own fixed sections or that order. They can be woven together or
  told another way, as long as the content is there and the conclusion comes
  last.
- Motion is a choice made per day, not a requirement. Some days have no
  animation at all and are very plain; some are quiet; some go all in. Vary
  it across days. Any motion has a reduced-motion fallback, and the content
  is visible without scripts.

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
- Copy: no en dashes, typographic quotes, no labels in tracked capitals.

## Decisions already made

- Name: One Day Late (renamed from "The Day Before" because of a trademark
  held by a calendar app). Planned domain: onedaylate.com.
- The 19 December 2026 page ("Opening Night") is approved: do not change its design.
- The start page lists topics, not outlet names.
- Hosting plan: GitHub Pages on the owner's personal account, then an email
  subscription for new pages.
