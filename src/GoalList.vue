<script setup>
import { computed, ref } from 'vue';
import AddEntry from './AddEntry.vue';
import EntryList from './EntryList.vue';
import SignIn from './SignIn.vue';
import { openGoalYear } from './time.js';
import { useAccount } from './useAccount.js';
import { useEntries } from './useEntries.js';

// One year's goals. They are written on the front page (`editable`), and only while
// that year is open. After that they can't be added to or deleted.
const props = defineProps({
  year: { type: Number, required: true },
  now: { type: Number, required: true },
  editable: { type: Boolean, default: false },
});

const { user } = useAccount();
const { entries, problem, add, remove } = useEntries('goals');
const editing = ref(false); // shows the goals one by one, so they can be deleted

// The first goals were saved without a year. They are for 2027.
const goals = computed(() => entries.value?.filter((goal) => (goal.year ?? 2027) === props.year) ?? null);

const isOpen = computed(() => openGoalYear(props.now) === props.year);
const canEdit = computed(() => props.editable && isOpen.value);
const empty = computed(() => {
  if (canEdit.value) return 'No goals yet.';
  return isOpen.value ? 'No goals yet. Add them on the HOME page.' : `No goals were set for ${props.year}.`;
});
</script>

<template>
  <section class="log">
    <h2>GOALS FOR {{ year }}</h2>
    <template v-if="user">
      <EntryList
        :removable="canEdit"
        :empty="empty"
        :block="!(canEdit && editing)"
        :entries="goals"
        :problem="problem"
        @remove="remove"
      />
      <button v-if="canEdit && goals?.length" class="edit" type="button" @click="editing = !editing">
        {{ editing ? 'Done' : 'Edit goals' }}
      </button>
      <AddEntry v-if="canEdit" label="Add a goal" @add="(text) => add(text, { year })" />
      <p v-if="canEdit" class="quiet">You can add and delete goals through January 7. Then they're set for the year.</p>
    </template>
    <SignIn v-else reason="Sign in to see your goals. Each person sees only their own." />
  </section>
</template>
