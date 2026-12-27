// Remembers what was loaded, so going back is instant. After a minute the old copy is still
// shown, while a newer one loads behind it.
const FRESH_FOR = 60_000;
const entries = new Map();

export const peek = (key) => entries.get(key)?.data;

// Gives a key its first data without asking the database. It counts as old already.
export const prime = (key, data) => entries.set(key, { at: 0, data, promise: null });

export const fetchOnce = (key, load) => {
  const entry = entries.get(key);
  if (entry && Date.now() - entry.at < FRESH_FOR) return entry.promise;

  const next = { at: Date.now(), data: entry?.data, promise: null };
  // Even a load that fails before it starts ends up as a rejected promise.
  next.promise = Promise.resolve().then(load).then(
    (data) => {
      // The same answer keeps the same objects, so nothing on screen is drawn again.
      if (JSON.stringify(data) !== JSON.stringify(next.data)) next.data = data;
      return next.data;
    },
    (error) => {
      if (entries.get(key) === next) {
        if (next.data === undefined) entries.delete(key);
        else next.at = 0;
      }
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
