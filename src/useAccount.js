import { ref } from 'vue';

const SIGN_IN_PROBLEMS = {
  'auth/popup-closed-by-user': 'Sign-in was not finished. Please try again.',
  'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups for this site, then try again.',
  'auth/unauthorized-domain': 'Google sign-in is not turned on for this web address yet.',
  'auth/network-request-failed': 'Could not reach Google. Check your connection and try again.',
};

// Shared by every page, so you stay signed in as you move around.
const user = ref(undefined); // undefined while finding out, null when signed out
const accountProblem = ref('');
let backend;

// Loaded after the page itself, so the countdown shows right away.
async function start() {
  try {
    backend = await (import.meta.env.MODE === 'demo'
      ? import('./backend/demo.js')
      : import('./backend/firebase.js'));
    backend.watchUser((person) => (user.value = person));
  } catch {
    accountProblem.value = 'Could not load your lists. Check your connection and refresh the page.';
  }
}

async function signIn() {
  accountProblem.value = '';
  try {
    await backend.signIn();
  } catch (error) {
    if (error.code === 'auth/cancelled-popup-request') return; // clicked twice
    accountProblem.value = SIGN_IN_PROBLEMS[error.code] ?? 'Could not sign in. Please try again.';
  }
}

let started = false;

export function useAccount() {
  if (!started) {
    started = true;
    start();
  }
  // By the time someone is signed in, the backend has loaded.
  return { user, accountProblem, signIn, signOut: () => backend.leave(), getBackend: () => backend };
}
