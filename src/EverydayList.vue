<script setup>
import { computed, reactive, ref, toRef } from 'vue';
import AddEntry from './AddEntry.vue';
import EntryList from './EntryList.vue';
import { describeDay, openGoalYear, parseDate } from './time.js';
import { useAccount } from './useAccount.js';
import { useEntries } from './useEntries.js';

// Things to do everyday, each with a box to check off for one day.
// The list itself is written on the front page (`editable`), and only while goals are
// open too. After that it can't be added to or deleted from, but the boxes still work.
const props = defineProps({
  date: { type: String, required: true }, // the day being checked off, such as 2027-01-01
  now: { type: Number, required: true },
  editable: { type: Boolean, default: false },
  hideDate: { type: Boolean, default: false }, // for a page that already shows the date
});

const { user } = useAccount();
const habits = reactive(useEntries('habits'));
const checks = reactive(useEntries('checks', toRef(props, 'date')));
const editing = ref(false); // shows the arrows and Delete buttons in place of the boxes

const canEdit = computed(() => props.editable && openGoalYear(props.now) !== null);
const isEditing = computed(() => canEdit.value && editing.value);
const problem = computed(() => habits.problem || checks.problem);
const entries = computed(() => {
  if (!habits.entries || !checks.entries) return null; // still loading
  return habits.entries.map((habit) => {
    const check = checks.entries.find((entry) => entry.habit === habit.id);
    return { ...habit, done: Boolean(check), saving: habit.saving || check?.saving };
  });
});

const dayName = computed(() => {
  const { weekday, monthName, ordinal } = describeDay(parseDate(props.date));
  return `${weekday}, ${monthName} ${ordinal}`;
});

// Each check mark is its own entry, named after its day and habit. It keeps the
// words too, so the month's tracker still makes sense if the habit is deleted.
function setDone(id, done) {
  const checkId = `${props.date}_${id}`;
  if (!done) return checks.remove(checkId);
  const { text } = habits.entries.find((habit) => habit.id === id);
  return checks.add(text, { habit: id }, checkId);
}
</script>

<template>
  <section v-if="user && (canEdit || entries?.length || problem)" class="log">
    <h2>
      THINGS TO DO EVERYDAY
      <small v-if="!hideDate">{{ dayName }}</small>
    </h2>
    <EntryList
      :checkable="!isEditing"
      :movable="isEditing"
      :removable="isEditing"
      empty="Nothing here yet."
      :entries="entries"
      :problem="problem"
      @done="setDone"
      @move="habits.move"
      @remove="habits.remove"
    />
    <template v-if="canEdit">
      <button v-if="entries?.length" class="edit" type="button" @click="editing = !editing">
        {{ editing ? 'Done' : 'Edit list' }}
      </button>
      <AddEntry label="Add something to do everyday" @add="habits.add" />
      <p class="quiet">You can add, rearrange and delete these through January 7. Then they're set for the year.</p>
    </template>
  </section>
</template>
