import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useLocation, useNavigationType } from 'react-router-dom';
import { changePage, prefersStill } from '../utils/motion';
import { preloadPage } from '../utils/pages';

// Where each page in the history was scrolled to.
const scrollPositions = new Map();

const RELOADED = 'reloaded-at';

// A page that cannot be fetched usually means the store was updated since this tab was
// opened. Loading the address afresh gets the new version. Tried once, not in a loop.
const reloadForUpdate = () => {
  const isRecent = Date.now() - Number(sessionStorage.getItem(RELOADED)) < 10_000;
  if (isRecent || !navigator.onLine) return false;
  sessionStorage.setItem(RELOADED, Date.now());
  window.location.reload();
  return true;
};

// The page on screen follows the address a moment later, so that the change can be animated
// and the scroll position set in one go. This covers links, buttons and the browser's own
// back and forward.
export const useShownLocation = () => {
  const location = useLocation();
  const arrivedBy = useNavigationType();
  const [shown, setShown] = useState(location);
  const latest = useRef(location);
  latest.current = location;

  // Remembered as it happens. By the time the address changes, it may be too late to ask.
  useEffect(() => {
    const remember = () => scrollPositions.set(shown.key, window.scrollY);
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, [shown.key]);

  useLayoutEffect(() => {
    if (shown.key === location.key) return;

    const place = arrivedBy === 'POP' ? scrollPositions.get(location.key) ?? 0 : 0;

    if (shown.pathname === location.pathname) {
      setShown(location);
      const isSameAddress = shown.search === location.search;
      // A link to the page you are on takes you to its top. Filters and dialogs keep your place.
      if (location.hash) return;
      if (isSameAddress && arrivedBy === 'REPLACE') {
        window.scrollTo({ top: 0, behavior: prefersStill() ? 'auto' : 'smooth' });
      } else if (arrivedBy === 'POP' || (arrivedBy === 'PUSH' && !location.state?.stay)) {
        requestAnimationFrame(() => window.scrollTo(0, place));
      }
      return;
    }

    const show = () => {
      if (latest.current !== location) return;
      changePage(shown.pathname, location.pathname, () => {
        flushSync(() => setShown(location));
        window.scrollTo(0, place);
        document.querySelector('main').focus({ preventScroll: true });
      });
    };
    preloadPage(location.pathname).then(show, () => reloadForUpdate() || show());
  }, [location, shown, arrivedBy]);

  return { shown, isChanging: shown.pathname !== location.pathname };
};
