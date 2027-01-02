// Demo mode (pnpm demo): a pretend person, and nothing is saved. Reloading starts over.
const entries = new Map();
const watchers = new Set(); // one for each list on the page
let tellUser = () => {};
let nextId = 1;

const tellWatchers = () => watchers.forEach((tell) => tell());

export function watchUser(onUser) {
  tellUser = onUser;
  onUser(null);
}

export const signIn = async () => tellUser({ uid: 'demo', email: 'demo@example.com' });

export const leave = async () => tellUser(null);

export function watchEntries(uid, kind, dates, onChange) {
  const inDates = (entry) => !dates || (entry.date >= dates.first && entry.date <= dates.last);
  const tell = () => onChange(
    [...entries.values()].filter((entry) => entry.kind === kind && inDates(entry)),
  );
  watchers.add(tell);
  tell();
  return () => watchers.delete(tell);
}

export async function addEntry(uid, kind, entry, givenId) {
  const id = givenId ?? `demo${nextId++}`;
  entries.set(id, { ...entry, kind, id, saving: false });
  tellWatchers();
}

export async function changeEntries(uid, kind, changes) {
  for (const [id, change] of Object.entries(changes)) entries.set(id, { ...entries.get(id), ...change });
  tellWatchers();
}

export async function removeEntry(uid, kind, id) {
  entries.delete(id);
  tellWatchers();
}
