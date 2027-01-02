# countycount

Countdown app in VueJS. It counts down to midnight in Los Angeles on New Year's Eve, says Happy New Year, then counts down to the next year and the next month.

## Run it

You need Node 24 and pnpm.

```bash
pnpm install
pnpm dev
```

Then open http://localhost:5195.

To see midnight without waiting, pretend it is another time (this only works with `pnpm dev`):

http://localhost:5195/?now=2026-12-31T23:59:45-08:00

## Test and build

```bash
pnpm test
pnpm build
```

## Where things are

- `src/App.vue`: what every page shares (the links and the heading)
- `src/HomePage.vue`: the front page
- `src/MonthPage.vue`: the page for a month, such as `/january`
- `src/router.js`: which address shows which page
- `src/SiteNav.vue`: the row of links
- `src/Countdown.vue`: one countdown
- `src/time.js`: the date math, always in Los Angeles time
- `src/useNow.js`: the ticking clock
- `src/useWakeLock.js`: keeps the phone screen on
- `tests/time.test.js`: checks the date math
