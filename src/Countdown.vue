<script setup>
import { computed } from 'vue';
import { timeLeft } from './time.js';

const props = defineProps({
  name: { type: String, required: true },
  target: { type: Number, required: true },
  now: { type: Number, required: true },
  big: { type: Boolean, default: false },
});

const left = computed(() => timeLeft(props.target, props.now));
const finalTen = computed(() => props.big && left.value.total <= 10);

const units = computed(() => {
  const { days, hours, minutes, seconds } = left.value;
  const list = [
    { label: 'hours', value: hours },
    { label: 'minutes', value: minutes },
    { label: 'seconds', value: seconds },
  ];
  if (days > 0 || !props.big) list.unshift({ label: 'days', value: days });
  return list;
});

const show = (unit) => (unit.label === 'days' ? unit.value : String(unit.value).padStart(2, '0'));
</script>

<template>
  <section class="countdown" :class="{ big }">
    <h2>Countdown to {{ name }}</h2>
    <p v-if="finalTen" :key="left.total" class="final">{{ left.total }}</p>
    <dl v-else role="timer">
      <div v-for="unit in units" :key="unit.label">
        <dd>{{ show(unit) }}</dd>
        <dt>{{ unit.label }}</dt>
      </div>
    </dl>
  </section>
</template>
