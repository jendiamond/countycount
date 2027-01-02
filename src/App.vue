<script setup>
import { computed } from 'vue';
import Countdown from './Countdown.vue';
import { getStatus } from './time.js';
import { useNow } from './useNow.js';
import { useWakeLock } from './useWakeLock.js';

const now = useNow();
useWakeLock();

const status = computed(() => getStatus(now.value));
</script>

<template>
  <main>
    <h1 v-if="status.isNewYearsDay">Happy New Year Kel, Ben, Dave, Lars & Jen! <span>{{ status.year }}</span></h1>
    <h2>2027 is going to be great!</h2>
    <Countdown
      v-for="countdown in status.countdowns"
      :key="countdown.target"
      v-bind="countdown"
      :now="now"
      :big="status.countdowns.length === 1"
    />
  </main>
</template>
