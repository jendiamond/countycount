<script setup>
import { computed } from 'vue';
import Countdown from './Countdown.vue';
import GoalList from './GoalList.vue';
import SignedInAs from './SignedInAs.vue';
import { getStatus } from './time.js';

const props = defineProps({
  now: { type: Number, required: true },
});

const status = computed(() => getStatus(props.now));
</script>

<template>
  <p v-if="status.isNewYearsDay" class="greeting">
    Happy New Year Kel, Ben, Dave, Lars & Jen! <span>{{ status.year }}</span>
  </p>
  <Countdown
    v-for="countdown in status.countdowns"
    :key="countdown.target"
    :title="`Countdown to ${countdown.name}`"
    :target="countdown.target"
    :now="now"
    :big="status.countdowns.length === 1"
  />
  <GoalList editable :now="now" />
  <SignedInAs />
</template>
