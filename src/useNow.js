import { onMounted, onUnmounted, ref } from 'vue';

// While developing, ?now=2026-12-31T23:59:45-08:00 pretends it is that time.
function previewOffset() {
  if (!import.meta.env.DEV) return 0;
  const start = Date.parse(new URLSearchParams(location.search).get('now'));
  return Number.isNaN(start) ? 0 : start - Date.now();
}

export function useNow() {
  const offset = previewOffset();
  const now = ref(Date.now() + offset);
  const tick = () => (now.value = Date.now() + offset);
  let timer;

  onMounted(() => (timer = setInterval(tick, 100)));
  onUnmounted(() => clearInterval(timer));

  return now;
}
