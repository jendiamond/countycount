<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { dayPath, MONTHS, today } from './time.js';

const props = defineProps({
  now: { type: Number, required: true },
});

const route = useRoute();

// The month we are in opens today's page. The others open the month's own page.
const links = computed(() => {
  const date = today(props.now);
  return [
    { text: 'HOME', to: '/', current: route.path === '/' },
    ...MONTHS.map((name, index) => ({
      text: name.slice(0, 3).toUpperCase(),
      label: name,
      to: index + 1 === date.month ? dayPath(date) : `/${name.toLowerCase()}`,
      current: route.meta.month === index + 1,
    })),
  ];
});
</script>

<template>
  <nav aria-label="Pages">
    <ul>
      <li v-for="link in links" :key="link.text">
        <RouterLink :to="link.to" :aria-label="link.label" :aria-current="link.current ? 'page' : undefined">
          {{ link.text }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
