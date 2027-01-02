<script setup>
import { computed } from 'vue';
import Countdown from './Countdown.vue';
import EverydayList from './EverydayList.vue';
import GoalList from './GoalList.vue';
import { describeDay, getMonthStatus, today } from './time.js';

const props = defineProps({
  month: { type: Number, required: true },
  now: { type: Number, required: true },
});

const status = computed(() => getMonthStatus(props.now, props.month));
</script>

<template>
  <h2 v-if="status.day" class="day-count"><span>{{ status.day }}</span> Day of {{ status.name }}</h2>
  <Countdown v-else :title="status.title" :target="status.target" :now="now" />
  <GoalList :year="today(now).year" :now="now" />
  <EverydayList :now="now" :date="describeDay(today(now)).date" />
</template>
