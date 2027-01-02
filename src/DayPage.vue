<script setup>
import { computed } from 'vue';
import DayLog from './DayLog.vue';
import { dayPath, describeDay, moveDay, today } from './time.js';

const props = defineProps({
  year: { type: Number, required: true },
  month: { type: Number, required: true },
  day: { type: Number, required: true },
  now: { type: Number, required: true },
});

const shown = computed(() => describeDay(props));
const current = computed(() => describeDay(today(props.now)).date);

// Dates written like 2027-01-01 sort in time order, so they can be compared directly.
const isFuture = computed(() => shown.value.date > current.value);
const hasNext = computed(() => shown.value.date < current.value);
</script>

<template>
  <h2 class="day-count">
    <span>{{ shown.ordinal }}</span> Day of {{ shown.monthName }}
    <small>{{ shown.weekday }}, {{ year }}</small>
  </h2>
  <p v-if="isFuture">This day hasn't started yet.</p>
  <DayLog v-else :date="shown.date" />
  <div class="day-links">
    <RouterLink :to="dayPath(moveDay(props, -1))">← Day before</RouterLink>
    <RouterLink v-if="hasNext" :to="dayPath(moveDay(props, 1))">Day after →</RouterLink>
  </div>
</template>
