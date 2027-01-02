<script setup>
// A list of intentions, activities or goals. With `removable`, each has a Delete button.
// With `block`, the entries run together, separated by commas.
defineProps({
  entries: { type: Array, default: null }, // null while loading
  problem: { type: String, default: '' },
  removable: { type: Boolean, default: false },
  empty: { type: String, required: true },
  block: { type: Boolean, default: false },
});
const emit = defineEmits(['remove']);

function confirmRemove(entry) {
  if (window.confirm(`Delete "${entry.text}"?`)) emit('remove', entry.id);
}
</script>

<template>
  <p v-if="problem" class="problem" role="alert">{{ problem }}</p>

  <p v-if="entries === null && !problem" class="quiet">Loading…</p>
  <p v-else-if="entries?.length === 0" class="quiet">{{ empty }}</p>
  <p v-else-if="entries && block" class="block">
    {{ entries.map((entry) => entry.text).join(', ') }}
    <em v-if="entries.some((entry) => entry.saving)">Saving…</em>
  </p>
  <ul v-else-if="entries">
    <li v-for="entry in entries" :key="entry.id">
      <span>{{ entry.text }} <em v-if="entry.saving">Saving…</em></span>
      <button v-if="removable" type="button" :aria-label="`Delete ${entry.text}`" @click="confirmRemove(entry)">
        Delete
      </button>
    </li>
  </ul>
</template>
