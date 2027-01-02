<script setup>
import { reactive, toRef } from 'vue';
import AddEntry from './AddEntry.vue';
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
      <h2>Intentions for the day</h2>
      <EntryList
        checkable
        empty="No intentions for this day yet."
        :entries="intentions.entries"
        :problem="intentions.problem"
        @done="intentions.setDone"
      />
      <AddEntry label="Add an intention" @add="intentions.add" />
    </section>
    <!-- Activities can't be added any more. Days that already have some still show them. -->
    <section v-if="activities.entries?.length || activities.problem" class="log" aria-label="Activities">
      <h2>What I did</h2>
      <EntryList
        removable
        empty="Nothing logged for this day yet."
        :entries="activities.entries"
        :problem="activities.problem"
        @remove="activities.remove"
      />
    </section>
  </template>
  <section v-else class="log">
    <SignIn reason="Sign in to add your intentions. Each person sees only their own." />
  </section>
</template>
