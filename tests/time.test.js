import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getMonthStatus, getStatus, ordinal, startOfMonth, timeLeft } from '../src/time.js';

const at = (iso) => Date.parse(iso);
const names = (status) => status.countdowns.map((c) => c.name);

test('New Year’s Eve counts down to LA midnight only', () => {
  const now = at('2026-12-31T20:30:00-08:00');
  const status = getStatus(now);
  assert.equal(status.isNewYearsDay, false);
  assert.deepEqual(names(status), ['2027']);
  assert.deepEqual(timeLeft(status.countdowns[0].target, now), {
    total: 12600, days: 0, hours: 3, minutes: 30, seconds: 0,
  });
});

test('the flip happens exactly at LA midnight', () => {
  const midnight = at('2027-01-01T00:00:00-08:00');
  const before = getStatus(midnight - 1);
  assert.equal(before.isNewYearsDay, false);
  assert.equal(timeLeft(before.countdowns[0].target, midnight - 1).total, 1);

  const after = getStatus(midnight);
  assert.equal(after.isNewYearsDay, true);
  assert.equal(after.year, 2027);
  assert.deepEqual(names(after), ['2028', 'February']);
  assert.equal(timeLeft(after.countdowns[0].target, midnight).days, 365);
  assert.equal(timeLeft(after.countdowns[1].target, midnight).days, 31);
});

test('New York midnight does not trigger it', () => {
  assert.equal(getStatus(at('2027-01-01T00:00:00-05:00')).isNewYearsDay, false);
});

test('the greeting ends after January 1', () => {
  const status = getStatus(at('2027-01-02T00:00:00-08:00'));
  assert.equal(status.isNewYearsDay, false);
  assert.deepEqual(names(status), ['2028', 'February']);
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
