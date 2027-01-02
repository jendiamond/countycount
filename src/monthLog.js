import { describeDay, moveDay, today } from './time.js';

// Sorts a month's intentions and activities into days, earliest first.
// Days with nothing written are left out.
export function groupByDay(intentions, activities) {
  const days = new Map();
  const dayFor = (date) => {
    if (!days.has(date)) days.set(date, { date, intentions: [], activities: [] });
    return days.get(date);
  };
  for (const entry of intentions) dayFor(entry.date).intentions.push(entry);
  for (const entry of activities) dayFor(entry.date).activities.push(entry);
  return [...days.values()].sort((a, b) => a.date.localeCompare(b.date));
}

// For each everyday thing, whether it was done on each day of the month.
// A day is 'done', 'missed' (it was on the list, but not checked off) or 'open'
// (still to come, today, or before it was on the list).
// Deleted things still show in the months when they were done.
export function trackMonth(habits, checks, { year, month }, currentDate) {
  const daysInMonth = moveDay({ year, month: month + 1, day: 1 }, -1).day;
  const lastDate = describeDay({ year, month, day: daysInMonth }).date;

  const rows = new Map();
  for (const { id, text, created } of habits) {
    rows.set(id, { id, text, since: describeDay(today(created)).date, done: new Set() });
  }
  for (const { habit, text, date } of checks) {
    if (!rows.has(habit)) rows.set(habit, { id: habit, text, since: null, done: new Set() });
    rows.get(habit).done.add(date);
  }

  return [...rows.values()]
    .filter((row) => row.done.size > 0 || row.since <= lastDate)
    .map(({ id, text, since, done }) => ({
      id,
      text,
      days: Array.from({ length: daysInMonth }, (_, index) => {
        const { date } = describeDay({ year, month, day: index + 1 });
        const wasOnList = since !== null && date >= since && date < currentDate;
        return { number: index + 1, state: done.has(date) ? 'done' : wasOnList ? 'missed' : 'open' };
      }),
    }));
}
