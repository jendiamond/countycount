import { onScopeDispose, ref, watch } from 'vue';
import { useAccount } from './useAccount.js';

// The signed-in person's entries of one kind, kept up to date: 'intentions', 'activities',
// 'goals', 'habits' (things to do everyday) or 'checks' (the days each habit was done).
// Intentions, activities and checks belong to a day, so they also need
// `from` and `to`, refs such as 2027-01-01. Leave out `to` for a single day.
export function useEntries(kind, from = ref(null), to = from) {
  const { user, getBackend } = useAccount();
  const entries = ref(null); // null while loading
  const problem = ref('');
  let stop = () => {};

  watch([user, from, to], ([person, first, last]) => {
    stop();
    stop = () => {};
    entries.value = null;
    problem.value = '';
    if (!person) return;
    stop = getBackend().watchEntries(
      person.uid,
      kind,
      first && { first, last },
      (list) => (entries.value = list.sort((a, b) => a.created - b.created)),
      () => (problem.value = `Could not load your ${kind}. Refresh the page to try again.`),
    );
  }, { immediate: true });

  onScopeDispose(() => stop());

  // `extra` is anything else to save with it, such as a goal's year.
  // Without an `id`, it gets a new one.
  async function add(text, extra = {}, id = null) {
    problem.value = '';
    const entry = { text, created: Date.now(), ...extra };
    if (from.value) entry.date = from.value;
    try {
      await getBackend().addEntry(user.value.uid, kind, entry, id);
    } catch {
      problem.value = `Could not save "${text}". Please add it again.`;
    }
  }

  async function setDone(id, done) {
    problem.value = '';
    try {
      await getBackend().changeEntry(user.value.uid, kind, id, { done });
    } catch {
      problem.value = 'Could not save that check mark. Please try again.';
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

  return { entries, problem, add, setDone, remove };
}
