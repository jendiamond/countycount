<script setup>
// Shown all day on January 1.
defineProps({
  year: { type: Number, required: true },
});
</script>

<template>
  <p class="greeting">Happy New Year Kel, Ben, Dave, Lars & Jen! <span>{{ year }}</span></p>
</template>
