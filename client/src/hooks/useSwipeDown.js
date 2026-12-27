import { useRef } from 'react';
import { EASE } from '../utils/motion';

const FAR_ENOUGH = 70;

// Lets a finger pull a panel down to close it. Spread the result on the part to pull.
// onClose gets how far down the panel was let go.
export const useSwipeDown = (panel, onClose) => {
  const start = useRef(null);
  const distance = (event) => Math.max(event.clientY - start.current, 0);

  const handleEnd = (event) => {
    if (start.current === null) return;
    const pulled = distance(event);
    start.current = null;
    panel.current.style.transform = '';
    if (event.type === 'pointerup' && pulled > FAR_ENOUGH) onClose(pulled);
    else panel.current.animate({ transform: [`translateY(${pulled}px)`, 'none'] }, { duration: 300, easing: EASE });
  };

  return {
    onPointerDown: (event) => {
      if (event.pointerType !== 'touch' || event.target.closest('button, a, input')) return;
      start.current = event.clientY;
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerMove: (event) => {
      if (start.current !== null) panel.current.style.transform = `translateY(${distance(event)}px)`;
    },
    onPointerUp: handleEnd,
    onPointerCancel: handleEnd,
    style: { touchAction: 'none' }
  };
};
