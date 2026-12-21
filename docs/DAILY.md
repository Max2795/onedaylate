# Adding a day

One page per day, about the day before. Each page is self-contained in
`days/YYYY-MM-DD/` and looks unlike every other day.

## Steps

1. **Research yesterday.** Search each desk below for the date. Keep only
   what happened or was reported that day. Note where sources disagree.
2. **Pick the theme.** Find the story or mood that defined the day and choose
   a visual world that fits it (19 Dec 2026: a record film opening, so a movie
   palace). Check `days.js` so it does not repeat a recent theme, palette or
   typeface.
3. **Write the page** in `days/YYYY-MM-DD/` (own `index.html`, CSS, JS).
   Required parts: opening, the day in brief, World, Politics, Markets,
   Tech and AI, culture/sport/science as the day warrants, Trending, numbers,
   **conclusion last**, then sources. Copy the footer `day-nav` block and the
   shared scripts from an earlier day. Copy the head tags too (icon,
   share tags, `og:url` and `canonical` set to
   `https://onedaylate.com/days/YYYY-MM-DD/`, `og:image` set to
   `https://onedaylate.com/days/YYYY-MM-DD/og.png`) and the three scripts
   (`days.js`, `shared/nav.js`, `shared/site.js`).
4. **Register it.** Add an entry at the top of `days.js` (date, title, theme,
   teaser, path, three colours, display font). The archive and the
   previous/next links update themselves. Then update the plain markup in
   the root `index.html` (the `latest-btn` link, the `leaf-day` block and the
   first item of the `wall` list) to the new day: that is what shows when
   scripts are off.
5. **Make its share card.** After registering the day, run
   `bash scripts/make-og.sh YYYY-MM-DD` and look at `days/YYYY-MM-DD/og.png`.
6. **Check it.** Open the page at desktop and phone width, with reduced
   motion on, and confirm every source link is right.

## Writing rules

- Plain words, short sentences, explain any jargon in the same breath.
- Jokes where they fit. Never about deaths, disasters, disease or war; those
  stories are told straight and set in calmer styling.
- No invented numbers or quotes. If sources disagree, say so.
- Markets are closed at weekends: use Friday's close and say so.
- When a story is about Anthropic or Claude, say plainly that the page is
  written with Claude.

## The desks

| Desk | Read |
|---|---|
| World | Reuters, Associated Press, BBC News, Al Jazeera, Euronews |
| Politics | NPR, Politico, The Hill, CBS News |
| Markets | CNBC, Yahoo Finance, Bloomberg, CoinDesk |
| Tech and AI | TechCrunch, The Verge, Ars Technica, The Decoder, company announcements |
| Science | Space.com, Nature News, PBS NewsHour |
| Culture and sport | Variety, The Hollywood Reporter, ESPN, The Canadian Press |
| Trending | Reddit top of the day, X trends, Hacker News front page, Google Trends, Know Your Meme |

## Preview and going live

Run `python -m http.server 4173` in the site folder and open
`http://localhost:4173`.

Pushing to `main` on GitHub deploys the site to https://onedaylate.com
(`.github/workflows/pages.yml`). Only the public files are copied; the
sitemap is written from the `days/` folders and the feed (`feed.xml`,
`scripts/build-feed.mjs`) from `days.js` on every deploy. The newsletter
service reads the feed to email each new page.

Statistics (GoatCounter) and the sign-up form (Buttondown) are switched on in
`shared/site.js`: fill in the account names there. The site-wide share
image `og.png` is rendered from `docs/og-card.html` with headless Chrome at
1200 x 630.
