<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { dayPath, monthPath, MONTHS, today } from './time.js';

const props = defineProps({
  now: { type: Number, required: true },
});

const route = useRoute();

// The month we are in opens today's page. A month that's over opens its log,
// and one that hasn't started opens its countdown.
function pathFor(month, date) {
  if (month === date.month) return dayPath(date);
  if (month < date.month) return monthPath({ year: date.year, month });
  return `/${MONTHS[month - 1].toLowerCase()}`;
}

const links = computed(() => {
  const date = today(props.now);
  return [
    { text: 'HOME', to: '/', current: route.path === '/' },
    ...MONTHS.map((name, index) => ({
      text: name.slice(0, 3).toUpperCase(),
      label: name,
      to: pathFor(index + 1, date),
      current: route.meta.month === index + 1,
    })),
    {
      text: String(date.year + 1),
      label: `Countdown to ${date.year + 1}`,
      to: '/countdown',
      current: route.path === '/countdown',
    },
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
