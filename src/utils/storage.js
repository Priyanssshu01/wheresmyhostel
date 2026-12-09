const STORAGE_PREFIX = 'wmh_v2_';
const LEGACY_PREFIXES = ['wmh_v1_'];

export function purgeLegacyStorage() {
  try {
    Object.keys(window.localStorage)
      .filter((k) => LEGACY_PREFIXES.some((prefix) => k.startsWith(prefix)))
      .forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // Ignore errors
  }
}

export function loadStoredState(key, fallback) {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveStoredState(key, value) {
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // Ignore quota / privacy mode errors gracefully
  }
}

export function clearAllStoredState() {
  try {
    Object.keys(window.localStorage)
      .filter(
        (k) =>
          k.startsWith(STORAGE_PREFIX) ||
          LEGACY_PREFIXES.some((prefix) => k.startsWith(prefix))
      )
      .forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // Ignore errors
  }
}
