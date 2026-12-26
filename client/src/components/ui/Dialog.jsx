import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

// Rendered outside the app's root, which is made inert while open. That keeps keyboard
// focus inside the dialog. On phones it rises from the bottom of the screen.
const Dialog = ({ isOpen, onClose, title, wide = false, children }) => {
  const panel = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    if (!isOpen) return undefined;

    const root = document.getElementById('root');
    const opener = document.activeElement;
    const handleKey = (event) => event.key === 'Escape' && close.current();

    if (!panel.current.contains(opener)) panel.current.focus();
    root.inert = true;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      root.inert = false;
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
      opener?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      <div className="absolute inset-0 animate-fade bg-black/55" onClick={onClose} aria-hidden="true" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={`sheet relative flex max-h-[92dvh] w-full animate-rise flex-col overflow-hidden rounded-t-tile outline-none sm:rounded-tile ${wide ? 'max-w-5xl' : 'max-w-xl'}`}
      >
        <div className="flex flex-shrink-0 items-center justify-between gap-4 py-3 pl-6 pr-3">
          <h2 className="title truncate text-xl">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-full bg-wash transition hover:rotate-90">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">{children}</div>
      </div>
    </div>,
    document.body
  );
};

export default Dialog;
