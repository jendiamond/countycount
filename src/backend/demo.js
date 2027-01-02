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

export function watchEntries(uid, kind, date, onChange) {
  const tell = () => onChange(
    [...entries.values()].filter((entry) => entry.kind === kind && (!date || entry.date === date)),
  );
  watchers.add(tell);
  tell();
  return () => watchers.delete(tell);
}

export async function addEntry(uid, kind, entry) {
  const id = `demo${nextId++}`;
  entries.set(id, { ...entry, kind, id, saving: false });
  tellWatchers();
}

export async function removeEntry(uid, kind, id) {
  entries.delete(id);
  tellWatchers();
}
