<script setup>
import { computed } from 'vue';
import { timeLeft } from './time.js';

const props = defineProps({
  title: { type: String, required: true },
  target: { type: Number, required: true },
  now: { type: Number, required: true },
  big: { type: Boolean, default: false },
  wideTitle: { type: Boolean, default: false },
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
    <!-- textLength makes the title reach both edges, whatever font the phone uses. -->
    <h2 v-if="wideTitle" class="wide-title">
      <svg viewBox="0 0 100 11"><text y="9" textLength="100">{{ title }}</text></svg>
    </h2>
    <h2 v-else>{{ title }}</h2>
    <p v-if="finalTen" :key="left.total" class="final">{{ left.total }}</p>
    <dl v-else role="timer">
      <div v-for="unit in units" :key="unit.label">
        <dd>{{ show(unit) }}</dd>
        <dt>{{ unit.label }}</dt>
      </div>
    </dl>
  </section>
</template>
