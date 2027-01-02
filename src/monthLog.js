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
