# One Day Late

A static news site. Every morning one new page gives the main news of the day
before, chosen from world, politics, markets, tech and AI, science, culture,
sport, and what was trending online (Reddit, X, Hacker News). Each page tells
the day as one story, in a design built around that day's biggest story, and
ends with a conclusion. All site content is in English.

The owner writes in Ukrainian: reply in Ukrainian.

## Structure

- `index.html`: start page and archive (night-blue "dawn wall": rising sun,
  tear-off calendar, days as posters in their own colours).
- `days/YYYY-MM-DD/`: one self-contained folder per day (`index.html`,
  `page.css`, `page.js`, `tokens.css`, `base.css`).
- `days.js`: list of days, newest first. The archive and prev/next links read it.
- `about/`: how the site is made, its rules, RSS (`#rss`, never link readers
  to the raw `feed.xml`), privacy. Keep the privacy notes
  true when a service is added or removed. No links to GitHub anywhere on the
  public site (owner's rule, 22 Dec 2026).
- `shared/nav.js`: prev/next links and the "Share this page" button on day
  pages. The button goes into `<div class="day-follow" data-follow></div>`.
- `favicon.svg`: tab icon. `apple-touch-icon.png`: the same for iPhones.
- `shared/site.js`: switches for statistics (GoatCounter) and the email
  sign-up (Buttondown); empty values keep them off.
- `scripts/make-og.sh DATE`: photographs the first screen of the day's page,
  without its buttons, as the share card `days/DATE/og.png` and the poster
  `ig.jpg` (Instagram and the start page). `scripts/build-feed.mjs`: the feed,
  built on deploy.
- `scripts/post-social.mjs`: posts each new day to X and Instagram after
  deploy (`.github/workflows/social.yml`); off until its secrets are set.
- `docs/DAILY.md`: step-by-step for adding a day. Follow it.
- `docs/DESIGN.md`: the approved design brief.
- `docs/`, `.claude/`, `.impeccable/` are working files: never deploy them.

No build step. Preview: `python -m http.server 4173 --bind 127.0.0.1`, then
open `http://localhost:4173`.

## Every new day

1. Look over the day before in all topics, then pick the main news (see "The
   main news comes first" below); note where sources disagree.
2. Find the world the day is set in (see "Every page is a world" below) and
   a page shape that follows from it. Neither may repeat a recent page, and
   nor may the palette or typeface (check `days.js` and the last three pages).
3. Required content: the main news of the day, **Trending**, the key numbers,
   **the conclusion last**, then sources with links. The other topics are
   optional. The shape that holds them is free.
4. Add the entry at the top of `days.js`, and update the plain fallback markup
   in `index.html` (`latest-btn`, `leaf-day`, first `wall` item with its poster `ig.jpg`).
5. Check at desktop and phone width (no sideways scroll, no console errors).

## The main news comes first

The point of the site is the main news of the day (owner's rule, 22 Dec 2026).

- **Trending is on every page, always.** It is the one required topic.
- World, Politics, Markets, Tech and AI, Science, Culture and Sport are topics
  to choose from, not a checklist. A page does not have to cover all of them.
- Look at every topic when researching, then keep what mattered that day. If
  one of these had nothing important, leave it out: no filler, and no note saying
  it is missing.
- One topic can have several stories and another none. The biggest stories get
  the most room.
- Judge a story by how much it mattered, not by whether it suits the page's
  theme or mood.

## Every page is a world

This is what makes the site worth opening (owner's rule, 21 Dec 2026, after
two flat, text-only test pages were rejected as a drop in quality).

- Each page is set in a concrete place or object taken from the day's news: a
  picture house, a shop till, a road. Something you can draw, not an abstract
  idea such as "second opinions", and not typography alone.
- The first screen is a built scene, drawn in code with depth, light, material
  and detail, that a visitor would want to show someone. The scene returns in
  new forms further down; it does not end after the first screen.
- The bar is the pages of 17, 18, 19 and 20 December 2026. Open them and match
  their level of craft and detail, or beat it. A simple page is still a
  finished picture, never a styled document.
- Motion tells something about the story (a needle brakes, a till prints).
  Give most pages a real animated moment, and something to press or play with
  where it fits. The amount varies by day; a fully still page is a rare
  choice, made only when the story asks for stillness.

## Every page has a wow moment

Owner's rule, 25 Dec 2026: use every design technology there is, make each
site different and extraordinarily good, and let it deliver the news.

- Nothing is off the table: real 3D (three.js, WebGL, shaders), canvas and
  particles, SVG and CSS 3D, physics, scroll-driven scenes, sound the reader
  switches on, moving type, and film craft (camera moves, depth of field,
  changing light, cuts, slow reveals, title sequences).
- Every page has at least one moment a visitor would record and send to a
  friend. Name it before building, and check at the end that it really lands.
- The technique comes from the story, so it changes too. Do not use the same
  main technique as the last two pages; 3D every night would become a template.
- The wow moment tells the news: the reader understands something better after
  seeing it. "Easy to read" below still holds, and stories about deaths,
  disasters, disease or war stay calm.
- Libraries live with the page, never on a CDN: bundle only what is used into
  `days/DATE/vendor/` with its licence note (three.js comes to about 140 KB
  compressed) and commit the source beside it.
- Text shows first and the heavy scene loads after it. Draw at a pixel ratio
  of 2 at most, pause scenes that are off screen, and keep the phone smooth.
- Without WebGL or scripts there is a drawn still picture. With reduced motion
  the scene shows one finished frame; the share cards are taken that way.
- Models, textures and sounds are made in code or free to use; no real logos,
  photos or likenesses.

## Every page is built differently

Pages must also differ in structure, not only in colour and animation (owner's
rule, 21 Dec 2026). The first pages all used one skeleton: hero with a prop,
one section per desk with a grid of cards, six numbers, trending, what is
next, conclusion. Do not repeat it.

- Let the world decide how the reader moves through the day: rooms, stops, a
  ledger, a map, hours on a clock, a programme, a letter, and so on.
- The brief, the stories, Trending and the numbers can be woven together in any
  order, as long as the content is there and the conclusion comes last.
- Never repeat the shape, world, palette or typeface of the last few days.

## Easy to read

The scene surrounds the text and never gets in its way.

- Body text is 18px or more, with strong contrast on a calm patch of
  background. Rich surfaces and moving things live around paragraphs, not
  under them.
- No animation makes anyone wait for the text.
- Any motion has a reduced-motion fallback, and the content is visible
  without scripts.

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
