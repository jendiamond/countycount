<script setup>
import { MONTHS } from './time.js';

const links = [
  { to: '/', text: 'HOME' },
  ...MONTHS.map((name) => ({
    to: `/${name.toLowerCase()}`,
    text: name.slice(0, 3).toUpperCase(),
    label: name,
  })),
];
</script>

<template>
  <nav aria-label="Pages">
    <ul>
      <li v-for="link in links" :key="link.to">
        <RouterLink :to="link.to" :aria-label="link.label">{{ link.text }}</RouterLink>
      </li>
    </ul>
  </nav>
</template>
