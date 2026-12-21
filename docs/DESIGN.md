# One Day Late: design

Approved 2026-12-20.

## Intent

A daily site. Each day one new page is added that sums up the previous day:
world news, politics, technology, AI, financial markets, other major events,
and whatever was trending on Reddit, X and similar places. Written in English,
in plain language anyone can follow, with humor where it fits.

What makes it special: **every page has its own design**, chosen to match the
theme of that day's news, with rich, detailed animation. Every page ends with
a conclusion.

## Goals

- One page per day, self-contained, visually unlike the other days.
- Simple, short, accessible writing. Jokes only where appropriate.
- A "what was trending" section on every page.
- A conclusion at the end of every page.
- Sources linked at the bottom of every page.

## Non-goals

- No CMS, no backend, no build step, no framework.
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

## Required parts of every day page

1. Opening that sets the day's theme.
2. The day in brief (top stories at a glance).
3. Sections: World, Politics, Markets, Tech & AI, Culture/Sport/Science as
   the day warrants.
4. Trending: what people were talking about online.
5. Numbers of the day.
6. **Conclusion** (always last before sources).
7. Sources.

All motion respects `prefers-reduced-motion`. Pages work on phones.

## First page: 2026-12-19, "Opening Night"

The day as a premiere night at an old movie palace, because the biggest
story of the Saturday was a record blockbuster opening. Curtain and film
leader countdown, a bulb marquee, a film strip of the top stories, section
"posters" in film genres, ticket stubs for the numbers, audience reactions
for trends, and end credits as the conclusion with a post-credits joke.
