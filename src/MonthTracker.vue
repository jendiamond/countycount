<script setup>
import { computed, reactive } from 'vue';
import { trackMonth } from './monthLog.js';
import { describeDay, today } from './time.js';
import { useEntries } from './useEntries.js';

// Which days of a month each everyday thing was done.
const props = defineProps({
  year: { type: Number, required: true },
  month: { type: Number, required: true },
  now: { type: Number, required: true },
});

const first = computed(() => describeDay({ ...props, day: 1 }).date);
const last = computed(() => describeDay({ ...props, day: 31 }).date);
const current = computed(() => describeDay(today(props.now)).date);

const habits = reactive(useEntries('habits'));
const checks = reactive(useEntries('checks', first, last));

const problem = computed(() => habits.problem || checks.problem);
const rows = computed(() => {
  if (!habits.entries || !checks.entries) return []; // still loading
  return trackMonth(habits.entries, checks.entries, props, current.value).map((row) => {
    const done = row.days.filter((day) => day.state === 'done').map((day) => day.number);
    const count = `${done.length} ${done.length === 1 ? 'day' : 'days'}`;
    return { ...row, count, summary: done.length ? `Done on ${done.join(', ')}` : 'Not done yet' };
  });
});
</script>

<template>
  <section v-if="rows.length || problem" class="log">
    <h2>THINGS TO DO EVERYDAY</h2>
    <p v-if="problem" class="problem" role="alert">{{ problem }}</p>
    <div v-for="row in rows" :key="row.id" class="tracker">
      <h3>{{ row.text }} <span>{{ row.count }}</span></h3>
      <div class="tracker-days" role="img" :aria-label="row.summary">
        <span v-for="day in row.days" :key="day.number" :class="day.state">{{ day.number }}</span>
      </div>
    </div>
  </section>
</template>
