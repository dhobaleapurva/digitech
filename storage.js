// The only place that touches LocalStorage. Phase 2 removes it for server data.
const PREFIX = 'dt.v1.';
const memory = {};
export const storage = {
  read(key, fallback) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw === null ? (memory[key] ?? fallback) : JSON.parse(raw);
    } catch { return memory[key] ?? fallback; }
  },
  write(key, value) {
    memory[key] = value;
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); }
    catch { throw new Error('Could not save. Browser storage may be full or blocked.'); }
  },
};
// Return copies so callers cannot mutate stored data by reference.
export const clone = (v) => JSON.parse(JSON.stringify(v));
