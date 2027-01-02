import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getMonthCountdown, getStatus, startOfMonth, timeLeft } from '../src/time.js';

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

test('each month page counts down to the right moment', () => {
  const now = at('2027-03-15T12:00:00-07:00');
  assert.deepEqual(getMonthCountdown(now, 3), {
    title: 'Time left in March', target: at('2027-04-01T00:00:00-07:00'),
  });
  assert.deepEqual(getMonthCountdown(now, 12), {
    title: 'Countdown to December', target: at('2027-12-01T00:00:00-08:00'),
  });
  assert.deepEqual(getMonthCountdown(now, 1), {
    title: 'Countdown to January 2028', target: at('2028-01-01T00:00:00-08:00'),
  });
});

test('the December page ends at the new year', () => {
  assert.equal(
    getMonthCountdown(at('2027-12-31T23:00:00-08:00'), 12).target,
    at('2028-01-01T00:00:00-08:00'),
  );
});
