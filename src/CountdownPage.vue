<script setup>
import { computed } from 'vue';
import Countdown from './Countdown.vue';
import NewYearGreeting from './NewYearGreeting.vue';
import { getStatus } from './time.js';

const props = defineProps({
  now: { type: Number, required: true },
});

const status = computed(() => getStatus(props.now));
</script>

<template>
  <NewYearGreeting v-if="status.isNewYearsDay" :year="status.year" />
  <!-- The countdown fills the phone, except on January 1 when the greeting does. -->
  <Countdown
    :title="`Countdown to ${status.year + 1}`"
    :target="status.nextYear"
    :now="now"
    :big="!status.isNewYearsDay"
  />
</template>
