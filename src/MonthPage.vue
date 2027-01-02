<script setup>
import { computed } from 'vue';
import Countdown from './Countdown.vue';
import { getMonthCountdown } from './time.js';

const props = defineProps({
  month: { type: Number, required: true },
  now: { type: Number, required: true },
});

const countdown = computed(() => getMonthCountdown(props.now, props.month));
</script>

<template>
  <Countdown :title="countdown.title" :target="countdown.target" :now="now" />
</template>
