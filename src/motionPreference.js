// One preference for both CSS and React. Respect system settings until intentionally overridden.
const query = window.matchMedia('(prefers-reduced-motion: reduce)');
const key = 'malandragem.motion';
const listeners = new Set();
let choice = 'auto';
try {
  const saved = localStorage.getItem(key);
  if (saved === 'full' || saved === 'reduced') choice = saved;
} catch { /* Browser may disallow storage. Preference still works in this tab. */ }

export const getReduced = () => choice === 'auto' ? query.matches : choice === 'reduced';
export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function sync() {
  document.documentElement.dataset.motion = getReduced() ? 'reduced' : 'full';
  listeners.forEach(listener => listener());
}
export function toggleMotion() {
  choice = getReduced() ? 'full' : 'reduced';
  try { localStorage.setItem(key, choice); } catch {}
  sync();
}
if (query.addEventListener) query.addEventListener('change', sync);
else query.addListener?.(sync);
sync();
