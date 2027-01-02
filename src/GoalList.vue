<script setup>
import EntryList from './EntryList.vue';
import SignIn from './SignIn.vue';
import { today } from './time.js';
import { useAccount } from './useAccount.js';
import { useEntries } from './useEntries.js';

// Goals are written on the front page (`editable`) and shown on the other pages.
defineProps({
  now: { type: Number, required: true },
  editable: { type: Boolean, default: false },
});

const { user } = useAccount();
const { entries, problem, add, remove } = useEntries('goals');
</script>

<template>
  <section class="log">
    <h2>GOALS FOR {{ today(now).year }}</h2>
    <EntryList
      v-if="user"
      :label="editable ? 'Add a goal' : ''"
      :empty="editable ? 'No goals yet.' : 'No goals yet. Add them on the HOME page.'"
      :entries="entries"
      :problem="problem"
      @add="add"
      @remove="remove"
    />
    <SignIn v-else reason="Sign in to see your goals. Each person sees only their own." />
  </section>
</template>
