<script setup>
import EditEntry from './EditEntry.vue';

// A list of intentions, activities or goals. With `removable`, each has a Delete button.
// With `checkable`, each has a box to check off when it is done.
// With `movable`, each has arrows to move it up or down.
// With `editable`, the words of each can be changed.
// With `block`, the entries run together, separated by commas.
defineProps({
  entries: { type: Array, default: null }, // null while loading
  problem: { type: String, default: '' },
  removable: { type: Boolean, default: false },
  editable: { type: Boolean, default: false },
  movable: { type: Boolean, default: false },
  checkable: { type: Boolean, default: false },
  empty: { type: String, required: true },
  block: { type: Boolean, default: false },
});
const emit = defineEmits(['remove', 'done', 'move', 'edit']);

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
    <li v-for="(entry, index) in entries" :key="entry.id">
      <EditEntry v-if="editable" :text="entry.text" @save="(text) => emit('edit', entry.id, text)" />
      <label v-else-if="checkable" class="check" :class="{ done: entry.done }">
        <input
          type="checkbox"
          :checked="Boolean(entry.done)"
          @change="emit('done', entry.id, $event.target.checked)"
        />
        <span>{{ entry.text }} <em v-if="entry.saving">Saving…</em></span>
      </label>
      <span v-else>{{ entry.text }} <em v-if="entry.saving">Saving…</em></span>
      <span v-if="movable" class="arrows">
        <button
          type="button"
          :aria-label="`Move ${entry.text} up`"
          :disabled="index === 0"
          @click="emit('move', entry.id, -1)"
        >↑</button>
        <button
          type="button"
          :aria-label="`Move ${entry.text} down`"
          :disabled="index === entries.length - 1"
          @click="emit('move', entry.id, 1)"
        >↓</button>
      </span>
      <button v-if="removable" type="button" :aria-label="`Delete ${entry.text}`" @click="confirmRemove(entry)">
        Delete
      </button>
    </li>
  </ul>
</template>
