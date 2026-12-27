import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { X } from 'lucide-react';
import Button from '../components/ui/Button';
import Notice, { LoadError } from '../components/ui/Notice';
import ProductCard from '../components/ui/ProductCard';
import { MosaicSkeleton } from '../components/ui/Skeleton';
import { useLoad } from '../hooks/useLoad';
import { useRoom } from '../hooks/useRoom';
import { useTitle } from '../hooks/useTitle';
import { listCategories } from '../services/catalogue';
import { roomStyle } from '../utils/colour';
import { measure, prefersStill, shuffle } from '../utils/motion';
import { prefetch } from '../utils/prefetch';
import { PRODUCTS_AT_A_TIME, shopRequest } from '../utils/requests';

const sorts = {
  featured: 'Our picks first',
  newest: 'Newest first',
  'price-low': 'Lowest price first',
  'price-high': 'Highest price first',
  rating: 'Best rated first'
};

// How many products were showing, so that coming back lands in the same place.
const shownFor = new Map();

const chip = 'flex min-h-[2.75rem] flex-shrink-0 items-center rounded-full px-4 font-semibold transition duration-300 ease-spring active:scale-95';

const Shop = () => {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '';
  const search = params.get('search') ?? '';
  const sort = params.get('sort') ?? 'featured';
  const onSale = params.has('sale');
  const filters = params.toString();
  const [, redraw] = useState(0);
  const limit = shownFor.get(filters) ?? PRODUCTS_AT_A_TIME;

  const { data: categories = [] } = useLoad('categories', listCategories);
  const { data, error, loading, reload } = useLoad(...shopRequest(params, limit));
  const current = categories.find((item) => item.slug === category);
  const title = search ? `“${search}”` : current?.name ?? (onSale ? 'On sale' : 'Everything');

  useRoom(current?.tone);
  useTitle(title);

  // When the filters change, the new results start in view, and cards that stay slide to
  // their new places.
  const bar = useRef(null);
  const results = useRef(null);
  const grid = useRef(null);
  const places = useRef(null);
  const products = data?.products;
  useLayoutEffect(() => {
    if (!places.current) return;
    const hidden = results.current.getBoundingClientRect().top - bar.current.offsetHeight;
    if (hidden < 0) window.scrollBy(0, hidden);
    if (grid.current) shuffle(grid.current, places.current);
    places.current = null;
  }, [products]);

  // Keeps the chosen category in sight in its row.
  useEffect(() => {
    const chosen = bar.current.querySelector('[aria-pressed="true"]');
    // The categories have not arrived yet.
    if (!chosen) return;
    const left = chosen.offsetLeft - (bar.current.clientWidth - chosen.offsetWidth) / 2;
    bar.current.scrollTo({ left, behavior: prefersStill() ? 'auto' : 'smooth' });
  }, [category, categories.length]);

  const filtersWith = (name, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    return next;
  };

  const change = (name, value) => {
    places.current = grid.current ? measure(grid.current) : new Map();
    setParams(filtersWith(name, value), { replace: true });
  };

  // Asks for the results as soon as a pointer or finger is on a filter, and shows them on the tap.
  const filter = (name, value) => ({
    onPointerEnter: () => prefetch(shopRequest(filtersWith(name, value))),
    onClick: () => change(name, value)
  });

  const more = limit + PRODUCTS_AT_A_TIME;
  const showMore = () => {
    shownFor.set(filters, more);
    redraw((count) => count + 1);
  };

  return (
    <div className="shell pt-4">
      <h1 className="display text-[clamp(3rem,11vw,10rem)]" key={title}>
        <span className="block animate-open">{title}</span>
      </h1>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="min-h-[1.75rem] min-w-[7rem] text-lg text-mute" role="status">
          {data && (data.total === 1 ? '1 product' : `${data.total} products`)}
        </p>
        <div className="flex gap-2">
          <button type="button" aria-pressed={onSale} className={`${chip} ${onSale ? 'bg-ink text-room' : 'bg-wash'}`} {...filter('sale', onSale ? '' : '1')}>
            On sale
          </button>
          <label className="sr-only" htmlFor="sort">Sort</label>
          <select id="sort" value={sort} onChange={(event) => change('sort', event.target.value === 'featured' ? '' : event.target.value)} className="field !min-h-[2.75rem] !w-auto !rounded-full !py-0 font-semibold">
            {Object.entries(sorts).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
      </div>

      <div
        ref={bar}
        className="no-bar room-bar sticky top-0 z-20 -mx-4 mb-1 mt-1 flex gap-2 overflow-x-auto px-4 py-3 sm:-mx-8 sm:px-8"
        role="group"
        aria-label="Categories"
      >
        {search && (
          <button type="button" className={`${chip} gap-2 bg-ink text-room`} {...filter('search', '')}>
            Clear search <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <button type="button" aria-pressed={!category} className={`${chip} ${category ? 'bg-wash' : 'bg-ink text-room'}`} {...filter('category', '')}>
          Everything
        </button>
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.slug === category}
            style={item.slug === category ? undefined : roomStyle(item.tone)}
            className={`${chip} hover:-translate-y-0.5 ${item.slug === category ? 'bg-ink text-room' : 'bg-room text-ink'}`}
            {...filter('category', item.slug === category ? '' : item.slug)}
          >
            {item.name}
          </button>
        ))}
      </div>

      {/* The browser must not follow a card to its new place. The effect above decides where the page goes. */}
      <div ref={results} className="[overflow-anchor:none]">
        {error && !data ? (
          <LoadError what="Products" onRetry={reload} />
        ) : !data ? (
          <MosaicSkeleton />
        ) : products.length === 0 ? (
          <Notice title="Nothing here" action="Show everything" to="/shop">
            {search ? `We could not find “${search}”. Try a shorter word or another category.` : 'No products match these filters yet.'}
          </Notice>
        ) : (
          <>
            <div ref={grid} className={`mosaic transition-opacity duration-300 ${loading ? 'opacity-60' : ''}`}>
              {products.map((product, i) => (
                <div key={product.id} data-key={product.id} className="min-w-0">
                  <ProductCard product={product} priority={i === 0} sizes={i % 5 ? undefined : '(min-width: 900px) 50vw, 100vw'} />
                </div>
              ))}
            </div>
            {data.total > products.length && (
              <div className="mt-8 text-center">
                <p className="mb-3 text-mute">{`You have seen ${products.length} of ${data.total}`}</p>
                <Button size="lg" onPointerEnter={() => prefetch(shopRequest(params, more))} onClick={showMore} disabled={loading}>
                  {loading ? 'One moment...' : 'Show more'}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Shop;
