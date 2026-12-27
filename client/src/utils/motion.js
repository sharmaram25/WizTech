export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const EASE = 'cubic-bezier(0.2, 0.9, 0.25, 1)';

const photoOf = (slug) =>
  [...document.querySelectorAll(`[data-photo="${CSS.escape(slug)}"]`)].find((element) => {
    const { top, bottom, width } = element.getBoundingClientRect();
    return width > 0 && bottom > 0 && top < window.innerHeight;
  });

const slugIn = (pathname) => pathname.match(/^\/product\/([^/]+)/)?.[1];

// The photo that was tapped, in case the same product is on the page twice.
let pressed = null;
export const rememberPhoto = (event) => {
  pressed = event.currentTarget.querySelector('[data-photo]');
};

// Swaps one page for another. The new one is there, and can be tapped, straight away. When
// either side is a product page, a copy of that product's photo travels between the two.
export const changePage = (from, to, render) => {
  if (prefersStill()) {
    render();
    return;
  }

  const slug = slugIn(to) ?? slugIn(from);
  const before = slug && (pressed?.isConnected && pressed.dataset.photo === slug ? pressed : photoOf(slug));
  pressed = null;
  const start = before?.getBoundingClientRect();
  const copy = before?.currentSrc ? before.cloneNode() : null;
  const src = before?.currentSrc;

  render();
  document.querySelector('main').animate({ opacity: [0, 1] }, { duration: 200, easing: 'ease-out' });

  const after = copy && photoOf(slug);
  if (!after) return;

  const end = after.getBoundingClientRect();
  copy.removeAttribute('data-photo');
  copy.removeAttribute('srcset');
  Object.assign(copy, { src, loading: 'eager', decoding: 'sync' });
  Object.assign(copy.style, {
    position: 'fixed',
    left: `${end.left}px`,
    top: `${end.top}px`,
    width: `${end.width}px`,
    height: `${end.height}px`,
    maxHeight: 'none',
    borderRadius: '1.75rem',
    transformOrigin: '0 0',
    pointerEvents: 'none',
    zIndex: 30
  });
  document.body.append(copy);

  const timing = { duration: 420, easing: EASE };
  const offset = `translate(${start.left - end.left}px, ${start.top - end.top}px) scale(${start.width / end.width})`;
  after.animate({ opacity: [0, 0] }, timing);
  copy
    .animate({ transform: [offset, 'none'] }, timing)
    .finished.catch(() => {})
    .then(() => copy.remove());
};

// A copy of the photo shrinks into the bag in the dock.
export const flyToBag = (source) => {
  const bag = document.querySelector('[data-bag]');
  if (!source || !bag || prefersStill()) return;

  const start = source.getBoundingClientRect();
  const end = bag.getBoundingClientRect();
  const size = Math.min(start.width, start.height, 260);
  const copy = document.createElement('div');
  Object.assign(copy.style, {
    position: 'fixed',
    left: `${start.left + (start.width - size) / 2}px`,
    top: `${Math.max(start.top, 0) + (Math.min(start.height, window.innerHeight) - size) / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '1.75rem',
    background: `center / cover url("${source.currentSrc || source.src}")`,
    pointerEvents: 'none',
    zIndex: 60
  });
  document.body.append(copy);

  const box = copy.getBoundingClientRect();
  const x = end.left + end.width / 2 - (box.left + size / 2);
  const y = end.top + end.height / 2 - (box.top + size / 2);
  copy
    .animate(
      [
        { transform: 'none' },
        { transform: `translate(${x * 0.35}px, ${y * 0.35 - 90}px) scale(0.6) rotate(-6deg)`, offset: 0.45 },
        { transform: `translate(${x}px, ${y}px) scale(0.06)`, opacity: 0.6 }
      ],
      { duration: 620, easing: 'cubic-bezier(0.45, 0, 0.4, 1)' }
    )
    .finished.catch(() => {})
    .then(() => copy.remove());
};

// Remembers where each item in a grid was, then slides it to where it is now.
export const measure = (grid) =>
  new Map([...grid.children].map((child) => [child.dataset.key, child.getBoundingClientRect()]));

export const shuffle = (grid, before) => {
  if (prefersStill()) return;

  for (const child of grid.children) {
    const now = child.getBoundingClientRect();
    if (now.top > window.innerHeight * 1.5) continue;

    const old = before.get(child.dataset.key);
    const frames = old
      ? [{ transform: `translate(${old.left - now.left}px, ${old.top - now.top}px) scale(${old.width / now.width})`, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }]
      : [{ opacity: 0, transform: 'scale(0.9)' }, { opacity: 1, transform: 'none' }];
    child.animate(frames, { duration: 450, easing: EASE });
  }
};
