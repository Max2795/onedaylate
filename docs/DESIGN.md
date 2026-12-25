# One Day Late: design

Approved 2026-12-20.

## Intent

A daily site. Each day one new page is added with the main news of the
previous day, chosen from world news, politics, markets, technology and AI,
science, culture, sport, and what was trending on Reddit, X and similar
places. Written in English, in plain language anyone can follow, with humor
where it fits.

What makes it special: **every page has its own design**, chosen to match the
theme of that day's news. Each page is a concrete, richly drawn world with its
own structure, and the text in it is easy to read. Every page ends with a
conclusion.

## Goals

- One page per day, self-contained, visually unlike the other days.
- Simple, short, accessible writing. Jokes only where appropriate.
- The main news of the day on every page; topics are chosen, not all required.
- A "what was trending" section on every page.
- A conclusion at the end of every page.
- Sources linked at the bottom of every page.

## Non-goals

- No CMS, no backend, no build step, no site framework. A page may carry its
  own libraries (three.js and the like), bundled once into its folder.
- No shared visual template between days.

## Anti-goals

- Jokes about deaths, disasters, disease or war. Those stories are written
  straight and set in restrained styling.
- Invented facts or numbers. If sources disagree, say so or leave it out.
- A page that looks like yesterday's page with new colors.

## Approaches considered

1. **Plain static HTML, one self-contained page per day** (chosen, my call).
   Every day owns its CSS and JS, so designs cannot interfere and any page
   can be as strange as it needs to be. Trade-off: no reuse between days.
2. Static site generator with a shared layout. Faster to add text, but a
   shared layout fights the "unique design every day" requirement.
3. Single-page app loading day content as data. Same problem as 2, plus
   a build step.

## Structure

```
index.html              archive: list of all days, newest first
days.js                 the list of days (date, title, theme, teaser)
shared/nav.css|js       thin "previous / archive / next" strip only
days/YYYY-MM-DD/        one folder per day: index.html (+ own css/js)
docs/DESIGN.md          this file
docs/DAILY.md           how to add a day; the source list
```

## Required content of every day page

Updated 22 Dec 2026: this is content to cover, not a fixed section order.
The page's shape is chosen per day (see "Every page is built differently" in
`CLAUDE.md`).

- An opening that sets the day's theme, and the top stories at a glance.
- The main news of the day. World, Politics, Markets, Tech and AI, Science,
  Culture and Sport are topics to choose from; a page does not have to cover
  them all.
- **Trending** (always): what people were talking about online.
- The day's key numbers.
- **Conclusion** (always last before sources).
- Sources.

All motion respects `prefers-reduced-motion`. Pages work on phones.

## First page: 2026-12-19, "Opening Night"

The day as a premiere night at an old movie palace, because the biggest
story of the Saturday was a record blockbuster opening. Curtain and film
leader countdown, a bulb marquee, a film strip of the top stories, section
"posters" in film genres, ticket stubs for the numbers, audience reactions
for trends, and end credits as the conclusion with a post-credits joke.
