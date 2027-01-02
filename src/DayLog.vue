<script setup>
import { reactive, toRef } from 'vue';
import EntryList from './EntryList.vue';
import SignIn from './SignIn.vue';
import { useAccount } from './useAccount.js';
import { useEntries } from './useEntries.js';

const props = defineProps({
  date: { type: String, required: true }, // such as 2027-01-01
});

const { user } = useAccount();
const date = toRef(props, 'date');

// Each list is used as a whole in the template, so reactive() unwraps its refs.
const intentions = reactive(useEntries('intentions', date));
const activities = reactive(useEntries('activities', date));
</script>

<template>
  <template v-if="user">
    <section class="log" aria-label="Intentions">
      <EntryList
        label="Intentions for the day"
        empty="No intentions for this day yet."
        :entries="intentions.entries"
        :problem="intentions.problem"
        @add="intentions.add"
        @remove="intentions.remove"
      />
    </section>
    <section class="log" aria-label="Activities">
      <EntryList
        label="What did you do?"
        empty="Nothing logged for this day yet."
        :entries="activities.entries"
        :problem="activities.problem"
        @add="activities.add"
        @remove="activities.remove"
      />
    </section>
  </template>
  <section v-else class="log">
    <SignIn reason="Sign in to add your intentions and activities. Each person sees only their own." />
  </section>
</template>
