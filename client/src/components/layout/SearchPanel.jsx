import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLoad } from '../../hooks/useLoad';
import { listCategories, listProducts } from '../../services/catalogue';
import useDockStore from '../../store/dockStore';
import { roomStyle } from '../../utils/colour';
import { rememberPhoto } from '../../utils/motion';
import { prefetchProduct } from '../../utils/prefetch';
import Photo from '../ui/Photo';
import Price from '../ui/Price';

const SHOWN = 6;

const SearchPanel = () => {
  const navigate = useNavigate();
  const close = useDockStore((state) => state.close);
  const [text, setText] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setSearch(text.trim()), 160);
    return () => clearTimeout(timer);
  }, [text]);

  const { data: categories = [] } = useLoad('categories', listCategories);
  const { data: products, error } = useLoad(`search:${search.toLowerCase()}`, () => listProducts({ search, limit: SHOWN }));

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate(text.trim() ? `/shop?search=${encodeURIComponent(text.trim())}` : '/shop');
    close();
  };

  return (
    <>
      <form onSubmit={handleSubmit} role="search" className="flex items-center gap-2 p-3 pb-0">
        <input
          data-autofocus
          type="search"
          enterKeyHint="search"
          aria-label="Search the store"
          placeholder="What are you after?"
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="title h-14 min-w-0 flex-1 rounded-[1.25rem] bg-wash px-5 text-xl text-ink outline-none placeholder:text-mute"
        />
        <button type="submit" aria-label="See all results" className="grid h-14 w-14 flex-shrink-0 place-items-center rounded-[1.25rem] bg-accent text-on-accent">
          <ArrowRight className="h-6 w-6" aria-hidden="true" />
        </button>
      </form>

      <div className="overflow-y-auto overscroll-contain p-3">
        {!search && (
          <ul className="no-bar -mx-3 mb-3 flex gap-2 overflow-x-auto px-3">
            {categories.map((category) => (
              <li key={category.id} className="flex-shrink-0">
                <Link
                  to={`/shop?category=${category.slug}`}
                  onClick={close}
                  style={roomStyle(category.tone)}
                  className="flex min-h-[2.75rem] items-center rounded-full bg-room px-4 font-semibold text-ink ring-1 ring-inset ring-white/20"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {error ? (
          <p className="p-3">Search is not working right now. Please try again in a moment.</p>
        ) : products?.length === 0 ? (
          <p className="p-3">Nothing matches “{search}”. Try a shorter word.</p>
        ) : (
          <ul className="grid grid-cols-3 gap-2" aria-label={search ? 'Results' : 'Popular'}>
            {(products ?? []).map((product) => (
              <li key={product.id}>
                <Link
                  to={`/product/${product.slug}`}
                  state={{ product }}
                  onClick={rememberPhoto}
                  onPointerEnter={() => prefetchProduct(product.slug)}
                  style={roomStyle(product.tone)}
                  className="flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-room text-ink ring-1 ring-inset ring-white/15 focus-visible:-outline-offset-4"
                >
                  <Photo src={product.image} slug={product.slug} sizes="160px" className="fade-down aspect-square w-full" />
                  <span className="flex flex-1 flex-col px-3 pb-3 text-sm leading-tight">
                    <span className="flex-1 font-semibold">{product.name}</span>
                    <Price product={{ price: product.price }} className="mt-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
};

export default SearchPanel;
