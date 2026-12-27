import { useEffect, useRef } from 'react';

// Panels and dialogs that are open, the newest last.
const layers = [];

const handleKey = (event) => {
  if (event.key === 'Escape') layers.at(-1)?.current();
};

// Escape closes the newest thing that is open. Where the browser allows it, so does the
// Back button or gesture on Android, instead of leaving the page.
export const useDismiss = (isOpen, onDismiss) => {
  const dismiss = useRef(onDismiss);
  dismiss.current = onDismiss;

  useEffect(() => {
    if (!isOpen) return undefined;

    if (window.CloseWatcher) {
      let watcher;
      // Each watcher works once, and the person may decide to stay.
      const watch = () => {
        watcher = new window.CloseWatcher();
        watcher.onclose = () => {
          watch();
          dismiss.current();
        };
      };
      watch();
      return () => watcher.destroy();
    }

    if (layers.push(dismiss) === 1) window.addEventListener('keydown', handleKey);
    return () => {
      layers.splice(layers.indexOf(dismiss), 1);
      if (layers.length === 0) window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen]);
};
