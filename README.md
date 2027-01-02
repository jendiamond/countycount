# countycount

Countdown app in VueJS. It counts down to midnight in Los Angeles on New Year's Eve, says Happy New Year, then counts down to the next year. Each month has its own page with its own countdown.

## Run it

You need Node 24 and pnpm.

```bash
pnpm install
pnpm dev
```

Then open http://localhost:5195.

To see midnight without waiting, pretend it is another time (this only works with `pnpm dev`):

http://localhost:5195/?now=2026-12-31T23:59:45-08:00

## Intentions, activities and goals

Each day has a page, such as `/january/01/2027`, where you sign in with Google and add your intentions. Each intention has a box to check off once it is done, and "Edit intentions" lets you change or delete them. When the day is over, they can only be checked off. Activities can no longer be added, but days that already have some still show them. Things to do everyday are also written on the front page. Every page except the countdown has a box to check each one off for the day, and a month's log, such as `/january/2027`, shows which days each was done. Goals are written on the front page and show on every month and day page. A year's goals, and the things to do everyday, can be added and deleted from December 1 through January 7, and then they are locked. The things to do everyday can be rearranged then too. The check boxes work all year. They are all kept in Firebase's database, in the same project as cardycards, and `firestore.rules` lets each person see only their own.

| Command | What it does |
| --- | --- |
| `pnpm demo` | Opens it with a **pretend person**, at http://localhost:5197. Nothing is saved. |
| `pnpm dev` | Opens it with **your real log** once you sign in. Changes are saved for real. |

A Firebase project has one set of database rules, so `firestore.rules` covers cardycards too. Keep both parts when changing it.

## Test and build

```bash
pnpm test
pnpm build
```

## Where things are

- `src/App.vue`: what every page shares (the links and the heading)
- `src/HomePage.vue`: the front page
- `src/CountdownPage.vue`: the countdown to the next year, at `/countdown`
- `src/NewYearGreeting.vue`: the greeting both of those show from January 1 through January 7
- `src/MonthPage.vue`: the page for a month, such as `/january`
- `src/DayPage.vue`: the page for one day
- `src/MonthLogPage.vue`: looking back at a month, such as `/january/2027`
- `src/monthLog.js`: sorts a month's entries into days, and works out the tracker
- `src/DayLog.vue`: a day's intentions and activities
- `src/GoalList.vue`: the goals
- `src/EverydayList.vue`: the things to do everyday, with their check boxes
- `src/MonthTracker.vue`: which days of a month they were done
- `src/EntryList.vue` and `src/AddEntry.vue`: the list and the Add box that intentions, activities and goals all use
- `src/EditEntry.vue`: the box for changing an intention's words
- `src/SignIn.vue` and `src/SignedInAs.vue`: signing in and out
- `src/useAccount.js`: who is signed in
- `src/useEntries.js`: loading, adding, checking off, rearranging and deleting
- `src/backend/`: `firebase.js` (the real log) and `demo.js` (the pretend one)
- `firestore.rules`: who can read and write what in the database
- `src/router.js`: which address shows which page
- `src/SiteNav.vue`: the row of links
- `src/Countdown.vue`: one countdown
- `src/time.js`: the date math, always in Los Angeles time
- `src/useNow.js`: the ticking clock
- `src/useWakeLock.js`: keeps the phone screen on
- `tests/time.test.js`: checks the date math
