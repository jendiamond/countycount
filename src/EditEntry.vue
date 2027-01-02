<script setup>
import { ref } from 'vue';

// A box for changing the words of something already on a list.
// It saves when you leave the box or press return.
const props = defineProps({
  text: { type: String, required: true },
});
const emit = defineEmits(['save']);

// Its own copy, so nothing that loads while you type can change it.
const draft = ref(props.text);

function save() {
  const text = draft.value.trim();
  draft.value = text || props.text; // an empty box goes back to what it was
  if (text && text !== props.text) emit('save', text);
}
</script>

<template>
  <input
    v-model="draft"
    :aria-label="`Change ${text}`"
    maxlength="500"
    autocomplete="off"
    enterkeyhint="done"
    @change="save"
    @keydown.enter="$event.target.blur()"
  />
</template>
