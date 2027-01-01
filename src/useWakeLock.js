import { onMounted, onUnmounted } from 'vue';

// Keeps the phone screen on while the countdown is open, where the browser allows it.
// The lock drops when you leave the page, so ask again on return. Some phones only
// grant it after a tap.
export function useWakeLock() {
  let lock = null;

  async function keepAwake() {
    if (!navigator.wakeLock || document.visibilityState !== 'visible') return;
    if (lock && !lock.released) return;
    try {
      lock = await navigator.wakeLock.request('screen');
    } catch {
      // Not allowed (low battery, for example). The countdown still works.
    }
  }

  onMounted(() => {
    keepAwake();
    document.addEventListener('visibilitychange', keepAwake);
    document.addEventListener('click', keepAwake);
  });
  onUnmounted(() => {
    document.removeEventListener('visibilitychange', keepAwake);
    document.removeEventListener('click', keepAwake);
    lock?.release();
  });
}
