import { onScopeDispose, ref, watch } from 'vue';

// Loaded only when a day page opens, so the countdown pages stay quick.
const loadBackend = () =>
  import.meta.env.MODE === 'demo' ? import('./backend/demo.js') : import('./backend/firebase.js');

const SIGN_IN_PROBLEMS = {
  'auth/popup-closed-by-user': 'Sign-in was not finished. Please try again.',
  'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups for this site, then try again.',
  'auth/unauthorized-domain': 'Google sign-in is not turned on for this web address yet.',
  'auth/network-request-failed': 'Could not reach Google. Check your connection and try again.',
};

// Who is signed in, and what they did on one day. `date` is a ref such as 2027-01-01.
export function useDayLog(date) {
  const user = ref(undefined); // undefined while finding out, null when signed out
  const activities = ref(null); // null while loading
  const problem = ref('');
  let backend;
  let stopUser = () => {};
  let stopDay = () => {};
  let closed = false;

  loadBackend().then(
    (loaded) => {
      if (closed) return;
      backend = loaded;
      stopUser = backend.watchUser((person) => (user.value = person));
    },
    () => (problem.value = 'Could not load the log. Check your connection and refresh the page.'),
  );

  watch([user, date], ([person, day]) => {
    stopDay();
    stopDay = () => {};
    activities.value = null;
    if (!person) return;
    problem.value = '';
    stopDay = backend.watchDay(
      person.uid,
      day,
      (list) => (activities.value = list.sort((a, b) => a.created - b.created)),
      () => (problem.value = 'Could not load your activities. Refresh the page to try again.'),
    );
  });

  onScopeDispose(() => {
    closed = true;
    stopUser();
    stopDay();
  });

  async function signIn() {
    problem.value = '';
    try {
      await backend.signIn();
    } catch (error) {
      if (error.code === 'auth/cancelled-popup-request') return; // clicked twice
      problem.value = SIGN_IN_PROBLEMS[error.code] ?? 'Could not sign in. Please try again.';
    }
  }

  async function add(text) {
    problem.value = '';
    try {
      await backend.addActivity(user.value.uid, { date: date.value, text, created: Date.now() });
    } catch {
      problem.value = `Could not save "${text}". Please add it again.`;
    }
  }

  async function remove(id) {
    problem.value = '';
    try {
      await backend.removeActivity(user.value.uid, id);
    } catch {
      problem.value = 'Could not delete that activity. Please try again.';
    }
  }

  return { user, activities, problem, signIn, signOut: () => backend.leave(), add, remove };
}
