<script setup>
import { ref } from 'vue';

// The box for adding an intention, activity or goal.
defineProps({
  label: { type: String, required: true },
});
const emit = defineEmits(['add']);

const text = ref('');

function save() {
  const entry = text.value.trim();
  if (!entry) return;
  emit('add', entry);
  text.value = '';
}
</script>

<template>
  <form @submit.prevent="save">
    <label>
      {{ label }}
      <input v-model="text" maxlength="500" autocomplete="off" enterkeyhint="done" />
    </label>
    <button class="main-button" type="submit">Add</button>
  </form>
</template>
