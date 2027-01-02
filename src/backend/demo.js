// Demo mode (pnpm demo): a pretend person, and nothing is saved. Reloading starts over.
const activities = new Map();
let tellUser = () => {};
let tellDay = () => {};
let nextId = 1;

export function watchUser(onUser) {
  tellUser = onUser;
  onUser(null);
  return () => (tellUser = () => {});
}

export const signIn = async () => tellUser({ uid: 'demo', email: 'demo@example.com' });

export const leave = async () => tellUser(null);

export function watchDay(uid, date, onChange) {
  tellDay = () => onChange(
    [...activities]
      .map(([id, activity]) => ({ ...activity, id, saving: false }))
      .filter((activity) => activity.date === date),
  );
  tellDay();
  return () => (tellDay = () => {});
}

export async function addActivity(uid, activity) {
  activities.set(`demo${nextId++}`, activity);
  tellDay();
}

export async function removeActivity(uid, id) {
  activities.delete(id);
  tellDay();
}
