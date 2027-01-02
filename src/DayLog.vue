<script setup>
import { toRef } from 'vue';
import EntryList from './EntryList.vue';
import SignIn from './SignIn.vue';
import { useAccount } from './useAccount.js';
import { useEntries } from './useEntries.js';

const props = defineProps({
  date: { type: String, required: true }, // such as 2027-01-01
});

const { user } = useAccount();
const { entries, problem, add, remove } = useEntries('activities', toRef(props, 'date'));
</script>

<template>
  <section class="log" aria-label="Activities">
    <EntryList
      v-if="user"
      label="What did you do?"
      empty="Nothing logged for this day yet."
      :entries="entries"
      :problem="problem"
      @add="add"
      @remove="remove"
    />
    <SignIn v-else reason="Sign in to see and add your activities. Each person sees only their own." />
  </section>
</template>
