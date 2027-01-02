// Everything runs on Los Angeles time, even if the phone is set to another zone.
const ZONE = 'America/Los_Angeles';

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const laFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: ZONE,
  hourCycle: 'h23',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
});

// The year, month, day and hour in Los Angeles.
export function today(ms) {
  const parts = {};
  for (const { type, value } of laFormat.formatToParts(ms)) parts[type] = Number(value);
  return parts;
}

// Midnight in LA on the 1st of a month (1-12; 13 means next January).
// LA is 8 hours behind UTC in winter and 7 in summer.
export function startOfMonth(year, month) {
  const summer = Date.UTC(year, month - 1, 1, 7);
  return today(summer).hour === 0 ? summer : Date.UTC(year, month - 1, 1, 8);
}

// What to show at a given moment.
export function getStatus(now) {
  const { year, month, day } = today(now);
  const countdowns = [{ name: String(year + 1), target: startOfMonth(year + 1, 1) }];

  // In December the next month starts at the new year, so one countdown covers both.
  if (month !== 12) {
    countdowns.push({ name: MONTHS[month], target: startOfMonth(year, month + 1) });
  }

  return { year, isNewYearsDay: month === 1 && day === 1, countdowns };
}

// 1 becomes 1st, 2 becomes 2nd, 11 becomes 11th.
export function ordinal(number) {
  const isTeen = number >= 11 && number <= 13;
  const ending = isTeen ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[number % 10] ?? 'th');
  return `${number}${ending}`;
}

// What a month's own page shows: the day we are on during that month,
// and a countdown to it the rest of the year.
export function getMonthStatus(now, month) {
  const { year, month: thisMonth, day } = today(now);
  const name = MONTHS[month - 1];

  if (month === thisMonth) return { name, day: ordinal(day) };
  if (month > thisMonth) {
    return { name, title: `Countdown to ${name}`, target: startOfMonth(year, month) };
  }
  // Already over this year, so count down to the next one.
  return { name, title: `Countdown to ${name} ${year + 1}`, target: startOfMonth(year + 1, month) };
}

// Rounds up, so the count reads 1 until the exact moment of midnight.
export function timeLeft(target, now) {
  const total = Math.max(0, Math.ceil((target - now) / 1000));
  return {
    total,
    days: Math.floor(total / 86400),
    hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
  };
}

// The year whose goals can be added or deleted right now, or null when they are locked.
// A year's goals are open from December 1 of the year before through January 7.
// firestore.rules has the same dates, so change both together.
export function openGoalYear(now) {
  const { year, month, day } = today(now);
  if (month === 12) return year + 1;
  if (month === 1 && day <= 7) return year;
  return null;
}

const pad = (number) => String(number).padStart(2, '0');

// The address of a day's page, such as /january/01/2027.
export function dayPath({ year, month, day }) {
  return `/${MONTHS[month - 1].toLowerCase()}/${pad(day)}/${year}`;
}

// The address of a month's log, such as /january/2027.
export function monthPath({ year, month }) {
  return `/${MONTHS[month - 1].toLowerCase()}/${year}`;
}

export function moveMonth({ year, month }, step) {
  const { year: newYear, month: newMonth } = moveDay({ year, month: month + step, day: 1 }, 0);
  return { year: newYear, month: newMonth };
}

// Turns 2027-01-05 back into its parts.
export function parseDate(date) {
  const [year, month, day] = date.split('-').map(Number);
  return { year, month, day };
}

// The day before (-1) or after (1). Plain calendar math, so it uses UTC throughout.
export function moveDay({ year, month, day }, step) {
  const moved = new Date(Date.UTC(year, month - 1, day + step));
  return { year: moved.getUTCFullYear(), month: moved.getUTCMonth() + 1, day: moved.getUTCDate() };
}

// False for days that don't exist, such as February 30.
export function isRealDay(date) {
  const same = moveDay(date, 0);
  return same.year === date.year && same.month === date.month && same.day === date.day;
}

export function describeDay({ year, month, day }) {
  return {
    date: `${year}-${pad(month)}-${pad(day)}`,
    ordinal: ordinal(day),
    monthName: MONTHS[month - 1],
    weekday: new Date(Date.UTC(year, month - 1, day))
      .toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' }),
  };
}
