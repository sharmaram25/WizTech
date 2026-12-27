import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useDismiss } from '../../hooks/useDismiss';
import { useSwipeDown } from '../../hooks/useSwipeDown';
import { confirm } from '../../utils/confirm';
import { prefersStill } from '../../utils/motion';

const isSheet = () => window.matchMedia('(max-width: 639px)').matches;

// Everything else on the page is made inert, which keeps keyboard focus inside. On phones it
// rises from the bottom of the screen and can be pulled back down.
const OpenDialog = ({ onClose, title, role = 'dialog', wide = false, children }) => {
  const layer = useRef(null);
  const panel = useRef(null);
  const wasEdited = useRef(false);
  const isBusy = useRef(false);

  const dismiss = async (pulled = 0) => {
    if (isBusy.current) return;
    isBusy.current = true;

    // Never throws away what somebody wrote because of a stray tap.
    const hasText = [...panel.current.querySelectorAll('input, textarea')].some((field) => field.value);
    const isLeaving =
      !(wasEdited.current && hasText) ||
      (await confirm({ title: 'Close without saving?', text: 'What you wrote will be lost.', action: 'Close it' }));

    if (isLeaving && !prefersStill()) {
      const timing = { duration: 180, easing: 'ease-in', fill: 'forwards' };
      layer.current.firstChild.animate({ opacity: 0 }, timing);
      const exit = isSheet()
        ? { transform: [`translateY(${pulled}px)`, 'translateY(100%)'] }
        : { transform: ['none', 'translateY(1rem)'], opacity: [1, 0] };
      await panel.current.animate(exit, timing).finished.catch(() => {});
    }
    isBusy.current = false;
    if (isLeaving) onClose();
  };

  useDismiss(true, dismiss);
  const pull = useSwipeDown(panel, dismiss);

  useEffect(() => {
    const opener = document.activeElement;
    const behind = [...document.body.children].filter((element) => element !== layer.current && !element.inert && !element.dataset.stays);
    const { overflow } = document.body.style;

    if (!panel.current.contains(opener)) (panel.current.querySelector('[data-autofocus]') ?? panel.current).focus();
    for (const element of behind) element.inert = true;
    document.body.style.overflow = 'hidden';

    return () => {
      for (const element of behind) element.inert = false;
      document.body.style.overflow = overflow;
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <div ref={layer} className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      <div className="absolute inset-0 animate-fade bg-black/55" onClick={() => dismiss()} aria-hidden="true" />
      <div
        ref={panel}
        role={role}
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        onInput={() => { wasEdited.current = true; }}
        className={`sheet relative flex max-h-[92dvh] w-full animate-rise flex-col overflow-hidden rounded-t-tile outline-none sm:rounded-tile ${wide ? 'max-w-5xl' : 'max-w-xl'}`}
      >
        <div {...pull} className="relative flex flex-shrink-0 items-center justify-between gap-4 py-3 pl-6 pr-3">
          <span aria-hidden="true" className="absolute left-1/2 top-1.5 h-1 w-10 -translate-x-1/2 rounded-full bg-line sm:hidden" />
          <h2 className="title truncate text-xl">{title}</h2>
          <button type="button" onClick={() => dismiss()} aria-label="Close" className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-full bg-wash transition hover:rotate-90">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">{children}</div>
      </div>
    </div>,
    document.body
  );
};

const Dialog = ({ isOpen, ...props }) => (isOpen ? <OpenDialog {...props} /> : null);

export default Dialog;
