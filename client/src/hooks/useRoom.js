import { useLayoutEffect } from 'react';
import { toRoom } from '../utils/colour';

const WHITE = { fill: '#ffffff', ink: '#0b0b0c' };

const paint = ({ fill, ink }) => {
  document.documentElement.style.setProperty('--room', fill);
  document.documentElement.style.setProperty('--room-ink', ink);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', fill);
};

// Paints the whole page, and the phone's browser bar, in a product's colour.
export const useRoom = (tone) => {
  useLayoutEffect(() => {
    paint(tone ? toRoom(tone) : WHITE);
  }, [tone]);

  useLayoutEffect(() => () => paint(WHITE), []);
};
