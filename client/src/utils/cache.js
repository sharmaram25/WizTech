// Remembers what was loaded for a short while, so going back is instant.
const FRESH_FOR = 60_000;
const entries = new Map();

export const peek = (key) => {
  const entry = entries.get(key);
  return entry && Date.now() - entry.at < FRESH_FOR ? entry.data : undefined;
};

export const fetchOnce = (key, load) => {
  const entry = entries.get(key);
  if (entry && Date.now() - entry.at < FRESH_FOR) return entry.promise;

  const next = { at: Date.now(), data: undefined, promise: null };
  // Even a load that fails before it starts ends up as a rejected promise.
  next.promise = Promise.resolve().then(load).then(
    (data) => {
      next.data = data;
      return data;
    },
    (error) => {
      if (entries.get(key) === next) entries.delete(key);
      throw error;
    }
  );
  entries.set(key, next);
  return next.promise;
};

// Call after changing data. Without a prefix it forgets everything.
export const forget = (prefix = '') => {
  for (const key of entries.keys()) if (key.startsWith(prefix)) entries.delete(key);
};
