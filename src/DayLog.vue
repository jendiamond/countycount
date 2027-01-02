<script setup>
import { ref, toRef } from 'vue';
import { useDayLog } from './useDayLog.js';

const props = defineProps({
  date: { type: String, required: true }, // such as 2027-01-01
});

const { user, activities, problem, signIn, signOut, add, remove } = useDayLog(toRef(props, 'date'));
const text = ref('');

function save() {
  const activity = text.value.trim();
  if (!activity) return;
  add(activity);
  text.value = '';
}

function confirmRemove(activity) {
  if (window.confirm(`Delete "${activity.text}"?`)) remove(activity.id);
}
</script>

<template>
  <section class="log" aria-label="Activities">
    <p v-if="problem" class="problem" role="alert">{{ problem }}</p>

    <p v-if="user === undefined && !problem" class="quiet">Loading…</p>

    <template v-else-if="user === null">
      <p>Sign in to see and add your activities. Each person sees only their own.</p>
      <button class="main-button" type="button" @click="signIn">Sign in with Google</button>
    </template>

    <template v-else-if="user">
      <form @submit.prevent="save">
        <label for="activity">What did you do?</label>
        <div class="add">
          <input id="activity" v-model="text" maxlength="500" autocomplete="off" enterkeyhint="done" />
          <button class="main-button" type="submit">Add</button>
        </div>
      </form>

      <p v-if="activities === null && !problem" class="quiet">Loading…</p>
      <p v-else-if="activities?.length === 0" class="quiet">Nothing logged for this day yet.</p>
      <ul v-else-if="activities">
        <li v-for="activity in activities" :key="activity.id">
          <span>{{ activity.text }} <em v-if="activity.saving">Saving…</em></span>
          <button type="button" :aria-label="`Delete ${activity.text}`" @click="confirmRemove(activity)">
            Delete
          </button>
        </li>
      </ul>

      <p class="quiet account">
        Signed in as {{ user.email }}
        <button type="button" @click="signOut">Sign out</button>
      </p>
    </template>
  </section>
</template>
