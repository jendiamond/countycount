<script setup>
import { reactive, ref, toRef, watch } from 'vue';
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

const editing = ref(false); // shows boxes to change the intentions, and Delete buttons
watch(date, () => (editing.value = false));

function toggleEditing() {
  // On an iPhone, tapping a button doesn't leave the box you were typing in.
  // Leaving it here saves the change.
  document.activeElement?.blur();
  editing.value = !editing.value;
}
</script>

<template>
  <template v-if="user">
    <section class="log" aria-label="Intentions">
      <h2>Intentions for the day</h2>
      <EntryList
        :checkable="!editing"
        :editable="editing"
        :removable="editing"
        empty="No intentions for this day yet."
        :entries="intentions.entries"
        :problem="intentions.problem"
        @done="intentions.setDone"
        @edit="intentions.setText"
        @remove="intentions.remove"
      />
      <button v-if="intentions.entries?.length" class="edit" type="button" @click="toggleEditing">
        {{ editing ? 'Done' : 'Edit intentions' }}
      </button>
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
