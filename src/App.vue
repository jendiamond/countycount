<script setup>
import { computed } from 'vue';
import SiteNav from './SiteNav.vue';
import { getStatus } from './time.js';
import { useNow } from './useNow.js';
import { useWakeLock } from './useWakeLock.js';

const now = useNow();
useWakeLock();

const year = computed(() => getStatus(now.value).year);
</script>

<template>
  <SiteNav :now="now" />
  <main>
    <h1 v-if="!$route.meta.noHeading"><span>{{ year }}</span> is going great!</h1>
    <RouterView :now="now" />
  </main>
</template>
