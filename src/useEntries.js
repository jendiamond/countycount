import { onScopeDispose, ref, watch } from 'vue';
import { useAccount } from './useAccount.js';

// The signed-in person's 'intentions', 'activities' or 'goals', kept up to date.
// Intentions and activities belong to a day, so they also need `date`, a ref such as 2027-01-01.
export function useEntries(kind, date = ref(null)) {
  const { user, getBackend } = useAccount();
  const entries = ref(null); // null while loading
  const problem = ref('');
  let stop = () => {};

  watch([user, date], ([person, day]) => {
    stop();
    stop = () => {};
    entries.value = null;
    problem.value = '';
    if (!person) return;
    stop = getBackend().watchEntries(
      person.uid,
      kind,
      day,
      (list) => (entries.value = list.sort((a, b) => a.created - b.created)),
      () => (problem.value = `Could not load your ${kind}. Refresh the page to try again.`),
    );
  }, { immediate: true });

  onScopeDispose(() => stop());

  async function add(text) {
    problem.value = '';
    const entry = { text, created: Date.now() };
    if (date.value) entry.date = date.value;
    try {
      await getBackend().addEntry(user.value.uid, kind, entry);
    } catch {
      problem.value = `Could not save "${text}". Please add it again.`;
    }
  }

  async function remove(id) {
    problem.value = '';
    try {
      await getBackend().removeEntry(user.value.uid, kind, id);
    } catch {
      problem.value = 'Could not delete that. Please try again.';
    }
  }

  return { entries, problem, add, remove };
}
