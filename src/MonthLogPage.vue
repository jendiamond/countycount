<script setup>
import { computed, reactive } from 'vue';
import EverydayList from './EverydayList.vue';
import GoalList from './GoalList.vue';
import MonthTracker from './MonthTracker.vue';
import SignedInAs from './SignedInAs.vue';
import SignIn from './SignIn.vue';
import { groupByDay } from './monthLog.js';
import { dayPath, describeDay, monthPath, MONTHS, moveMonth, parseDate, today } from './time.js';
import { useAccount } from './useAccount.js';
import { useEntries } from './useEntries.js';

const props = defineProps({
  year: { type: Number, required: true },
  month: { type: Number, required: true },
  now: { type: Number, required: true },
});

const { user } = useAccount();

const name = computed(() => MONTHS[props.month - 1]);
// Dates are compared as text, so 31 works as the last day of every month.
const first = computed(() => describeDay({ ...props, day: 1 }).date);
const last = computed(() => describeDay({ ...props, day: 31 }).date);

const intentions = reactive(useEntries('intentions', first, last));
const activities = reactive(useEntries('activities', first, last));

const problem = computed(() => intentions.problem || activities.problem);
const days = computed(() => {
  if (!intentions.entries || !activities.entries) return null; // still loading
  return groupByDay(intentions.entries, activities.entries).map((day) => {
    const date = parseDate(day.date);
    const { weekday, ordinal } = describeDay(date);
    return { ...day, title: `${weekday} the ${ordinal}`, path: dayPath(date) };
  });
});

const hasNext = computed(() => {
  const current = today(props.now);
  return props.year * 12 + props.month < current.year * 12 + current.month;
});
</script>

<template>
  <h2 class="month-title">{{ name }} {{ year }}</h2>

  <MonthTracker v-if="user" :year="year" :month="month" :now="now" />
  <section class="log" :aria-label="`${name} ${year}`">
    <SignIn v-if="!user" reason="Sign in to look back at your month. Each person sees only their own." />
    <p v-else-if="problem" class="problem" role="alert">{{ problem }}</p>
    <p v-else-if="days === null" class="quiet">Loading…</p>
    <p v-else-if="days.length === 0" class="quiet">No intentions written in {{ name }} {{ year }}.</p>
    <article v-for="day in days" v-else :key="day.date" class="past-day">
      <h3><RouterLink :to="day.path">{{ day.title }}</RouterLink></h3>
      <template v-if="day.intentions.length">
        <h4>Intentions</h4>
        <ul><li v-for="entry in day.intentions" :key="entry.id">{{ entry.done ? '✓ ' : '' }}{{ entry.text }}</li></ul>
      </template>
      <template v-if="day.activities.length">
        <h4>What I did</h4>
        <ul><li v-for="entry in day.activities" :key="entry.id">{{ entry.text }}</li></ul>
      </template>
    </article>
  </section>

  <div class="day-links">
    <RouterLink :to="monthPath(moveMonth(props, -1))">← Month before</RouterLink>
    <RouterLink v-if="hasNext" :to="monthPath(moveMonth(props, 1))">Month after →</RouterLink>
  </div>
  <GoalList v-if="user" :year="year" :now="now" />
  <EverydayList :now="now" :date="describeDay(today(now)).date" />
  <SignedInAs />
</template>
