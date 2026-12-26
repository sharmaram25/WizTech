import { useLayoutEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { X } from 'lucide-react';
import Button from '../components/ui/Button';
import Notice, { LoadError } from '../components/ui/Notice';
import ProductCard from '../components/ui/ProductCard';
import { Skeletons } from '../components/ui/Skeleton';
import { useLoad } from '../hooks/useLoad';
import { useRoom } from '../hooks/useRoom';
import { useTitle } from '../hooks/useTitle';
import { browseProducts, listCategories } from '../services/catalogue';
import { roomStyle } from '../utils/colour';
import { measure, shuffle } from '../utils/motion';

// Five cards fill two rows of the mosaic, so this always ends in a full row.
const PAGE = 20;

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
  const limit = shownFor.get(filters) ?? PAGE;

  const { data: categories = [] } = useLoad('categories', listCategories);
  const { data, error, loading, reload } = useLoad(`shop:${filters}:${limit}`, () =>
    browseProducts({ category, search, sort, onSale, limit })
  );
  const current = categories.find((item) => item.slug === category);
  const title = search ? `“${search}”` : current?.name ?? (onSale ? 'On sale' : 'Everything');

  useRoom(current?.tone);
  useTitle(title);

  // When the filters change, cards that stay slide to their new places.
  const grid = useRef(null);
  const places = useRef(null);
  const products = data?.products;
  useLayoutEffect(() => {
    if (!grid.current || !places.current) return;
    shuffle(grid.current, places.current);
    places.current = null;
  }, [products]);

  const change = (name, value) => {
    if (grid.current) places.current = measure(grid.current);
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true, preventScrollReset: true }
    );
  };

  const showMore = () => {
    shownFor.set(filters, limit + PAGE);
    redraw((count) => count + 1);
  };

  return (
    <div className="shell pt-4">
      <h1 className="display text-[clamp(3rem,11vw,10rem)]" key={title}>
        <span className="block animate-open">{title}</span>
      </h1>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="min-h-[1.75rem] text-lg text-mute" role="status">
          {data && (data.total === 1 ? '1 product' : `${data.total} products`)}
        </p>
        <div className="flex gap-2">
          <button type="button" aria-pressed={onSale} className={`${chip} ${onSale ? 'bg-ink text-room' : 'bg-wash'}`} onClick={() => change('sale', onSale ? '' : '1')}>
            On sale
          </button>
          <label className="sr-only" htmlFor="sort">Sort</label>
          <select id="sort" value={sort} onChange={(event) => change('sort', event.target.value === 'featured' ? '' : event.target.value)} className="field !min-h-[2.75rem] !w-auto !rounded-full !py-0 font-semibold">
            {Object.entries(sorts).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
      </div>

      <div className="no-bar -mx-4 mb-3 mt-3 flex gap-2 overflow-x-auto px-4 py-1 sm:-mx-8 sm:px-8" role="group" aria-label="Categories">
        {search && (
          <button type="button" className={`${chip} gap-2 bg-ink text-room`} onClick={() => change('search', '')}>
            Clear search <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <button type="button" aria-pressed={!category} className={`${chip} ${category ? 'bg-wash' : 'bg-ink text-room'}`} onClick={() => change('category', '')}>
          Everything
        </button>
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.slug === category}
            style={item.slug === category ? undefined : roomStyle(item.tone)}
            className={`${chip} hover:-translate-y-0.5 ${item.slug === category ? 'bg-ink text-room' : 'bg-room text-ink'}`}
            onClick={() => change('category', item.slug === category ? '' : item.slug)}
          >
            {item.name}
          </button>
        ))}
      </div>

      {error ? (
        <LoadError what="Products" onRetry={reload} />
      ) : !data ? (
        <div className="mosaic"><Skeletons count={10} className="aspect-[3/4] min-h-full" /></div>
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
              <Button size="lg" onClick={showMore} disabled={loading}>Show more</Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Shop;
