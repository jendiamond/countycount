import assert from 'node:assert/strict';
import { test } from 'node:test';
import { groupByDay, trackMonth } from '../src/monthLog.js';
import {
  dayPath, describeDay, getMonthStatus, getStatus, isRealDay, monthPath, moveDay, moveMonth,
  openGoalYear, ordinal, parseDate, startOfMonth, timeLeft, today,
} from '../src/time.js';

const at = (iso) => Date.parse(iso);

test('New Year’s Eve counts down to LA midnight', () => {
  const now = at('2026-12-31T20:30:00-08:00');
  const status = getStatus(now);
  assert.equal(status.isNewYear, false);
  assert.equal(status.isDecember, true);
  assert.deepEqual(timeLeft(status.nextYear, now), {
    total: 12600, days: 0, hours: 3, minutes: 30, seconds: 0,
  });
});

test('the flip happens exactly at LA midnight', () => {
  const midnight = at('2027-01-01T00:00:00-08:00');
  const before = getStatus(midnight - 1);
  assert.equal(before.isNewYear, false);
  assert.equal(timeLeft(before.nextYear, midnight - 1).total, 1);

  const after = getStatus(midnight);
  assert.equal(after.isNewYear, true);
  assert.equal(after.isDecember, false);
  assert.equal(after.year, 2027);
  assert.equal(timeLeft(after.nextYear, midnight).days, 365);
});

test('New York midnight does not trigger it', () => {
  assert.equal(getStatus(at('2027-01-01T00:00:00-05:00')).isNewYear, false);
});

test('the greeting ends after January 7', () => {
  assert.equal(getStatus(at('2027-01-07T23:59:59-08:00')).isNewYear, true);
  assert.equal(getStatus(at('2027-01-08T00:00:00-08:00')).isNewYear, false);
});

test('month starts follow daylight saving time', () => {
  assert.equal(startOfMonth(2027, 3), at('2027-03-01T00:00:00-08:00'));
  assert.equal(startOfMonth(2027, 4), at('2027-04-01T00:00:00-07:00'));
  assert.equal(startOfMonth(2027, 11), at('2027-11-01T00:00:00-07:00'));
  assert.equal(startOfMonth(2027, 12), at('2027-12-01T00:00:00-08:00'));
});

test('the current month counts up, one day at a time', () => {
  const dayOf = (iso, month) => getMonthStatus(at(iso), month).day;
  assert.equal(dayOf('2027-01-01T00:00:00-08:00', 1), '1st');
  assert.equal(dayOf('2027-01-01T23:59:59-08:00', 1), '1st');
  assert.equal(dayOf('2027-01-02T00:00:00-08:00', 1), '2nd');
  assert.equal(dayOf('2027-01-31T23:59:59-08:00', 1), '31st');
  assert.equal(dayOf('2027-02-01T00:00:00-08:00', 2), '1st');
});

test('the other months count down', () => {
  const now = at('2027-03-15T12:00:00-07:00');
  assert.deepEqual(getMonthStatus(now, 12), {
    name: 'December',
    title: 'Countdown to December',
    target: at('2027-12-01T00:00:00-08:00'),
  });
  assert.deepEqual(getMonthStatus(now, 1), {
    name: 'January',
    title: 'Countdown to January 2028',
    target: at('2028-01-01T00:00:00-08:00'),
  });
});

test('day endings are right all month', () => {
  const special = {
    1: 'st', 2: 'nd', 3: 'rd', 21: 'st', 22: 'nd', 23: 'rd', 31: 'st',
  };
  for (let day = 1; day <= 31; day++) {
    assert.equal(ordinal(day), `${day}${special[day] ?? 'th'}`);
  }
});

test('the link for today changes at LA midnight', () => {
  assert.equal(dayPath(today(at('2027-01-01T23:59:59-08:00'))), '/january/01/2027');
  assert.equal(dayPath(today(at('2027-01-02T00:00:00-08:00'))), '/january/02/2027');
});

test('moving a day crosses months and years', () => {
  assert.deepEqual(moveDay({ year: 2027, month: 1, day: 1 }, -1), { year: 2026, month: 12, day: 31 });
  assert.deepEqual(moveDay({ year: 2028, month: 2, day: 28 }, 1), { year: 2028, month: 2, day: 29 });
});

test('days that do not exist are turned away', () => {
  assert.equal(isRealDay({ year: 2027, month: 2, day: 29 }), false);
  assert.equal(isRealDay({ year: 2028, month: 2, day: 29 }), true);
  assert.equal(isRealDay({ year: 2027, month: 1, day: 0 }), false);
});

test('describes a day', () => {
  assert.deepEqual(describeDay({ year: 2027, month: 1, day: 1 }), {
    date: '2027-01-01', ordinal: '1st', monthName: 'January', weekday: 'Friday',
  });
});

test('moving a month crosses years', () => {
  assert.equal(monthPath(moveMonth({ year: 2027, month: 1 }, -1)), '/december/2026');
  assert.equal(monthPath(moveMonth({ year: 2027, month: 12 }, 1)), '/january/2028');
});

test('a written date turns back into its parts', () => {
  assert.deepEqual(parseDate('2027-01-05'), { year: 2027, month: 1, day: 5 });
});

test('a month is sorted into days, without the empty ones', () => {
  const entry = (date, text) => ({ date, text });
  const days = groupByDay(
    [entry('2027-01-10', 'Rest')],
    [entry('2027-01-10', 'Napped'), entry('2027-01-02', 'Ran'), entry('2027-01-10', 'Read')],
  );
  assert.deepEqual(days.map((day) => day.date), ['2027-01-02', '2027-01-10']);
  assert.deepEqual(days[0].intentions, []);
  assert.deepEqual(days[1].intentions.map((e) => e.text), ['Rest']);
  assert.deepEqual(days[1].activities.map((e) => e.text), ['Napped', 'Read']);
});

test('goals are open from December 1 through January 7', () => {
  const open = (iso) => openGoalYear(at(iso));
  assert.equal(open('2027-01-02T12:00:00-08:00'), 2027);
  assert.equal(open('2027-01-07T23:59:59-08:00'), 2027);
  assert.equal(open('2027-01-08T00:00:00-08:00'), null);
  assert.equal(open('2027-07-04T12:00:00-07:00'), null);
  assert.equal(open('2027-11-30T23:59:59-08:00'), null);
  assert.equal(open('2027-12-01T00:00:00-08:00'), 2028);
  assert.equal(open('2028-01-01T00:00:00-08:00'), 2028);
});

test('the tracker shows which days each thing was done', () => {
  const habits = [
    { id: 'a', text: 'Walk', created: at('2027-01-02T23:30:00-08:00') },
    { id: 'b', text: 'Later', created: at('2027-02-01T00:00:00-08:00') },
  ];
  const checks = [
    { habit: 'a', text: 'Walk', date: '2027-01-03' },
    { habit: 'gone', text: 'Deleted', date: '2027-01-01' },
  ];
  const rows = trackMonth(habits, checks, { year: 2027, month: 1 }, '2027-01-05');
  assert.deepEqual(rows.map((row) => row.text), ['Walk', 'Deleted']);
  assert.equal(rows[0].days.length, 31);
  assert.deepEqual(
    rows[0].days.slice(0, 6).map((day) => day.state),
    ['open', 'missed', 'done', 'missed', 'open', 'open'],
  );
  assert.equal(rows[1].days[0].state, 'done');
  assert.equal(rows[1].days[1].state, 'open');
});

test('the tracker has the right number of days, even in a leap year', () => {
  const habits = [{ id: 'a', text: 'Walk', created: at('2027-01-01T12:00:00-08:00') }];
  const days = (year, month) => trackMonth(habits, [], { year, month }, '2029-01-01')[0].days.length;
  assert.equal(days(2027, 2), 28);
  assert.equal(days(2028, 2), 29);
  assert.equal(days(2027, 12), 31);
});
