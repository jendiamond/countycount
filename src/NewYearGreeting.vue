<script setup>
// Shown from January 1 through January 7.
defineProps({
  year: { type: Number, required: true },
});
</script>

<template>
  <p class="greeting">Happy New Year Kel, Ben, Dave, Lars & Jen! <span>{{ year }}</span></p>
</template>
