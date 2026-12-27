import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, ShoppingBag, Store, User } from 'lucide-react';
import useCartStore, { countItems } from '../../store/cartStore';
import useDockStore from '../../store/dockStore';
import { useAdd } from '../../hooks/useAdd';
import { useDismiss } from '../../hooks/useDismiss';
import { useSwipeDown } from '../../hooks/useSwipeDown';
import AddLabel from '../ui/AddLabel';
import Button from '../ui/Button';
import Photo from '../ui/Photo';
import Price from '../ui/Price';
import AccountPanel from './AccountPanel';
import BagPanel from './BagPanel';
import SearchPanel from './SearchPanel';

const items = [
  { label: 'Home', icon: Home, to: '/' },
  { label: 'Shop', icon: Store, to: '/shop' },
  { label: 'Search', icon: Search, panel: 'search', Content: SearchPanel },
  { label: 'Bag', icon: ShoppingBag, panel: 'bag', Content: BagPanel },
  { label: 'You', icon: User, panel: 'account', Content: AccountPanel }
];

const placeOf = (pathname) => {
  if (pathname === '/') return 0;
  if (/^\/(shop|product)/.test(pathname)) return 1;
  if (pathname === '/checkout') return 3;
  if (/^\/(profile|admin|login|register|forgot|reset)/.test(pathname)) return 4;
  return -1;
};

// Keeps the open dock above the on-screen keyboard and inside what is left of the screen.
const useKeyboardSpace = (dock, isOpen) => {
  useEffect(() => {
    const view = window.visualViewport;
    if (!isOpen || !view) return undefined;

    const place = () => {
      dock.current.style.setProperty('--keyboard', `${Math.max(0, window.innerHeight - view.height - view.offsetTop)}px`);
      dock.current.style.setProperty('--view', `${view.height}px`);
    };
    place();
    view.addEventListener('resize', place);
    view.addEventListener('scroll', place);
    const element = dock.current;
    return () => {
      view.removeEventListener('resize', place);
      view.removeEventListener('scroll', place);
      element.style.removeProperty('--keyboard');
    };
  }, [dock, isOpen]);
};

// "/" or Ctrl+K opens search from anywhere, unless something is being typed or a dialog is open.
const useSearchKey = (open) => {
  useEffect(() => {
    const handleKey = (event) => {
      const isShortcut = event.key === '/' || (event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey));
      if (!isShortcut || event.target.closest('input, textarea, select, [role=dialog]') || document.getElementById('root').inert) return;
      event.preventDefault();
      open('search');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);
};

// One bar for the whole store, on phones and desktops alike. It opens into search, the
// bag or the account, and offers the product on screen once its own button is out of sight.
const Dock = () => {
  // The address itself, not the page on screen, so that a tap shows at once.
  const { pathname } = useLocation();
  const dock = useRef(null);
  const content = useRef(null);
  const { panel, offer, open, toggle, close } = useDockStore();
  const count = useCartStore((state) => countItems(state.lines));
  const [isAdded, addToBag] = useAdd();
  const isOpen = Boolean(panel);
  // Stays drawn while the dock closes around it.
  const lastPanel = useRef(null);
  if (panel) lastPanel.current = panel;
  const { Content } = items.find((item) => item.panel === lastPanel.current && lastPanel.current) ?? {};

  useKeyboardSpace(dock, isOpen);
  useSearchKey(open);
  useDismiss(isOpen, close);
  const pull = useSwipeDown(dock, close);

  // Covers the browser's own back and forward.
  useEffect(() => close(), [pathname, close]);

  useEffect(() => {
    if (!panel) return undefined;

    const opener = document.activeElement;
    const first = content.current.querySelector('[data-autofocus]') ?? content.current;
    first.focus({ preventScroll: true });
    first.select?.();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      if (dock.current?.contains(opener)) opener.focus({ preventScroll: true });
    };
  }, [panel]);

  const active = panel ? items.findIndex((item) => item.panel === panel) : placeOf(pathname);
  const showOffer = offer && !isOpen;

  // Every link in the dock closes it, also one to the page already on screen.
  const handleClick = (event) => event.target.closest('a') && close();

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/55 transition-opacity duration-300 ${isOpen ? '' : 'pointer-events-none opacity-0'}`}
        onClick={close}
        aria-hidden="true"
      />
      <div
        ref={dock}
        onClick={handleClick}
        className="dock night fixed inset-x-3 z-50 mx-auto overflow-hidden rounded-tile shadow-2xl ring-1 ring-white/20 transition-[max-width] duration-500 ease-spring"
        style={{
          maxWidth: isOpen ? '32rem' : '25rem',
          bottom: 'calc(max(0.75rem, env(safe-area-inset-bottom)) + var(--keyboard, 0px))'
        }}
      >
        <div
          className="grid transition-[grid-template-rows] duration-500 ease-spring"
          style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
        >
          <div
            ref={content}
            tabIndex={-1}
            role="dialog"
            aria-label={lastPanel.current ?? undefined}
            inert={isOpen ? undefined : ''}
            className="min-h-0 overflow-hidden outline-none"
          >
            <div {...pull} className="grid h-5 place-items-center sm:hidden" aria-hidden="true"><span className="h-1 w-10 rounded-full bg-white/30" /></div>
            <div key={lastPanel.current} className="flex max-h-[min(38rem,calc(var(--view,100dvh)-7rem))] animate-fade flex-col">
              {Content && <Content />}
            </div>
          </div>
        </div>

        <div
          className="grid transition-[grid-template-rows] duration-500 ease-spring"
          style={{ gridTemplateRows: showOffer ? '1fr' : '0fr' }}
        >
          <div className="min-h-0 overflow-hidden" inert={showOffer ? undefined : ''}>
            {offer && (
              <div className="flex items-center gap-3 p-2 pb-0">
                <Photo src={offer.image} sizes="56px" className="h-14 w-14 flex-shrink-0 rounded-[1.25rem]" />
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate font-semibold">{offer.name}</p>
                  <Price product={offer} className="text-sm" />
                </div>
                <Button variant="accent" onClick={(event) => addToBag(offer, event.currentTarget.parentElement.querySelector('img'))} className="px-5"><AddLabel isAdded={isAdded}>Add</AddLabel></Button>
              </div>
            )}
          </div>
        </div>

        <nav aria-label="Main" className="relative grid grid-cols-5 p-1.5">
          <span
            aria-hidden="true"
            className="absolute inset-y-1.5 left-1.5 w-[calc((100%-0.75rem)/5)] rounded-[1.375rem] bg-accent transition duration-500 ease-spring"
            style={{ transform: `translateX(${Math.max(active, 0) * 100}%)`, opacity: active < 0 ? 0 : 1 }}
          />
          {items.map(({ label, icon: Icon, to, panel: name }, index) => {
            const isActive = index === active;
            const look = `relative flex h-14 flex-col items-center justify-center gap-0.5 rounded-[1.375rem] text-xs font-semibold transition-colors duration-300 active:scale-95 focus-visible:-outline-offset-4 ${isActive ? 'text-on-accent' : 'text-ink'}`;
            const inside = (
              <>
                <span className="relative" data-bag={name === 'bag' ? '' : undefined}>
                  <Icon className="h-6 w-6" strokeWidth={isActive ? 2.5 : 2} aria-hidden="true" />
                  {name === 'bag' && count > 0 && (
                    <span
                      key={count}
                      className={`absolute -right-2.5 -top-1.5 grid h-5 min-w-[1.25rem] animate-bump place-items-center rounded-full px-1 text-xs font-bold ${isActive ? 'bg-on-accent text-accent' : 'bg-accent text-on-accent'}`}
                    >
                      {count}
                    </span>
                  )}
                </span>
                <span>{label}</span>
              </>
            );

            return to ? (
              <Link key={label} to={to} className={look} aria-current={pathname === to ? 'page' : undefined}>
                {inside}
              </Link>
            ) : (
              <button key={label} type="button" className={look} aria-expanded={panel === name} onClick={() => toggle(name)}>
                {inside}
              </button>
            );
          })}
        </nav>
        <p className="sr-only" role="status">{count === 1 ? '1 item in your bag' : `${count} items in your bag`}</p>
      </div>
    </>
  );
};

export default Dock;
