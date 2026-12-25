# Adding a day

One page per day, about the day before. Each page is self-contained in
`days/YYYY-MM-DD/` and looks unlike every other day.

## Steps

1. **Research yesterday.** Look through each desk below for the date. Keep only
   what happened or was reported that day, then choose the main news: a desk
   with nothing important is left out, except Trending, which is always on
   the page (see "The main news comes first" in
   `CLAUDE.md`). Note where sources disagree.
2. **Pick the concept.** Find the story or mood that defined the day and
   choose a concept for the whole page that fits it: its shape, its look and
   how much it moves (19 Dec 2026: a record film opening, so a movie palace).
   Read "Every page is a world", "Every page has a wow moment", "Every page is
   built differently" and "Easy to read" in `CLAUDE.md`. Name the wow moment
   and the technique behind it (3D, shaders, film craft and so on). Check
   `days.js` and the last three pages so the world, page shape, technique,
   palette and typeface do not repeat, and so the new page
   is at least as rich and finished as they are.
3. **Write the page** in `days/YYYY-MM-DD/` (own `index.html`, CSS, JS).
   Required content: the main news of the day, **Trending**, the key numbers,
   **conclusion last**, then sources. The other desks are optional.
   The sections, their order (apart from the conclusion
   and sources) and their form are free. Copy the footer `day-nav` block and the
   shared scripts from an earlier day. Put
   `<div class="day-follow" data-follow></div>` at the end of the conclusion:
   the share button and the email link appear there. Copy the head tags too (icon,
   share tags, `og:url` and `canonical` set to
   `https://onedaylate.com/days/YYYY-MM-DD/`, `og:image` set to
   `https://onedaylate.com/days/YYYY-MM-DD/og.png`, `og:image:alt` with one
   sentence on what the scene shows, `apple-touch-icon`) and the three scripts
   (`days.js`, `shared/nav.js`, `shared/site.js`).
4. **Register it.** Add an entry at the top of `days.js` (date, title, theme,
   teaser, path, three colours, display font). The archive and the
   previous/next links update themselves. Then update the plain markup in
   the root `index.html` (the `latest-btn` link, the `leaf-day` block and the
   first item of the `wall` list) to the new day: that is what shows when
   scripts are off.
5. **Make its share cards.** Run `bash scripts/make-og.sh YYYY-MM-DD` and look
   at `days/YYYY-MM-DD/og.png` (links and X) and `days/YYYY-MM-DD/ig.jpg`
   (Instagram and the start page's poster wall, 1080 x 1350). They are pictures
   of the page's own first screen, without buttons, taken with reduced motion.
   So the title, the date and the scene must all fit at 1280 x 672 and at
   600 x 750. If something is cut off, fix the page's CSS at that size; to
   leave an element out, give it `data-card-hide`. Run it again after any
   change to the first screen.
6. **Check it.** Open the page at desktop and phone width, with reduced
   motion on, and confirm every source link is right.

## Writing rules

- Plain words, short sentences, explain any jargon in the same breath.
- Jokes where they fit. Never about deaths, disasters, disease or war; those
  stories are told straight and set in calmer styling.
- No invented numbers or quotes. If sources disagree, say so.
- Markets are closed at weekends: use Friday's close and say so.

## The desks

Where to look. Only Trending must be on every page.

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

## Social posts

After every deploy `.github/workflows/social.yml` runs
`scripts/post-social.mjs`. It waits until the new page and its card are live,
then posts the day to X (text, `og.png`, link) and Instagram (`ig.jpg`,
caption). Posted days are recorded in `.github/social-posted.json`, so a day
is never posted twice. Only days from the last three days are posted, and the
first run on a platform posts just the newest day. To see the captions without
sending anything: `node scripts/post-social.mjs --dry-run`.

Each platform is off until its secrets are set in the repository on GitHub
(Settings, Secrets and variables, Actions):

- **X:** `X_API_KEY`, `X_API_SECRET`, `X_ACCESS_TOKEN`, `X_ACCESS_SECRET`.
  From an app at developer.x.com with Read and write permission; generate the
  access token and secret after setting that permission.
- **Instagram:** `IG_USER_ID`, `IG_ACCESS_TOKEN`. The account must be a
  professional one (Business or Creator). From an app at developers.facebook.com
  with the Instagram API with Instagram Login and the
  `instagram_business_content_publish` permission; use a long-lived token.
- **Renewing the Instagram token:** it lasts 60 days.
  `.github/workflows/social-token.yml` renews it on the 1st and 15th of each
  month if `SECRETS_PAT` is set: a fine-grained GitHub token for this
  repository only, with Secrets set to Read and write.

To post again by hand, run the workflow from the Actions tab.
