<script setup>
import { computed } from 'vue';
import Countdown from './Countdown.vue';
import NewYearGreeting from './NewYearGreeting.vue';
import { getStatus } from './time.js';

const props = defineProps({
  now: { type: Number, required: true },
});

const status = computed(() => getStatus(props.now));

// This page's first greeting is for 2028.
const showGreeting = computed(() => status.value.isNewYearsDay && status.value.year >= 2028);
</script>

<template>
  <NewYearGreeting v-if="showGreeting" :year="status.year" />
  <!-- The countdown fills the phone, except when the greeting does. -->
  <Countdown
    class="full-width"
    wide-title
    :title="`Countdown to ${status.year + 1}`"
    :target="status.nextYear"
    :now="now"
    :big="!showGreeting"
  />
</template>
