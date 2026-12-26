import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchOnce, forget, peek } from '../utils/cache';

// Loads data and remembers it under a key. While the key changes, the previous data stays
// on screen, so filters never flash an empty page. Pass a null key to wait.
export const useLoad = (key, load) => {
  const [state, setState] = useState(() => ({ key, data: key ? peek(key) : undefined, error: null }));
  const loader = useRef(load);
  loader.current = load;
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!key) return undefined;

    let current = true;
    fetchOnce(key, () => loader.current()).then(
      (data) => current && setState({ key, data, error: null }),
      (error) => {
        console.error(`Could not load ${key}:`, error.message);
        if (current) setState((previous) => ({ ...previous, key, error }));
      }
    );
    return () => {
      current = false;
    };
  }, [key, attempt]);

  const reload = useCallback(() => {
    if (key) forget(key);
    setAttempt((count) => count + 1);
  }, [key]);

  const known = key && state.key !== key ? peek(key) : undefined;
  return {
    data: known ?? state.data,
    error: state.key === key ? state.error : null,
    loading: Boolean(key) && state.key !== key && known === undefined,
    reload
  };
};
