<script setup>
import { computed } from 'vue';
import Countdown from './Countdown.vue';
import GoalList from './GoalList.vue';
import SignedInAs from './SignedInAs.vue';
import { getStatus, openGoalYear } from './time.js';
import { useAccount } from './useAccount.js';

const props = defineProps({
  now: { type: Number, required: true },
});

const { user } = useAccount();
const status = computed(() => getStatus(props.now));

// In December, next year's goals show below this year's.
const goalYears = computed(() => {
  const { year } = status.value;
  const hasNextYear = user.value && openGoalYear(props.now) === year + 1;
  return hasNextYear ? [year, year + 1] : [year];
});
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
  <GoalList v-for="year in goalYears" :key="year" editable :year="year" :now="now" />
  <SignedInAs />
</template>
