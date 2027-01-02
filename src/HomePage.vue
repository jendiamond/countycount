<script setup>
import { computed } from 'vue';
import Countdown from './Countdown.vue';
import EverydayList from './EverydayList.vue';
import GoalList from './GoalList.vue';
import NewYearGreeting from './NewYearGreeting.vue';
import SignedInAs from './SignedInAs.vue';
import { describeDay, getStatus, openGoalYear, today } from './time.js';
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
  <NewYearGreeting v-if="status.isNewYearsDay" :year="status.year" />
  <!-- In December the countdown fills the phone, ready for New Year's Eve. -->
  <Countdown
    :title="`Countdown to ${status.year + 1}`"
    :target="status.nextYear"
    :now="now"
    :big="status.isDecember"
  />
  <GoalList v-for="year in goalYears" :key="year" editable :year="year" :now="now" />
  <EverydayList editable :now="now" :date="describeDay(today(now)).date" />
  <SignedInAs />
</template>
