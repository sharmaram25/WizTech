import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { useLoad } from '../../hooks/useLoad';
import { listCategories, listProducts } from '../../services/catalogue';
import useDockStore from '../../store/dockStore';
import { roomStyle } from '../../utils/colour';
import { MiniCards } from '../ui/MiniCard';
import Suggestions from './Suggestions';

const SHOWN = 6;

const SearchPanel = () => {
  const navigate = useNavigate();
  const close = useDockStore((state) => state.close);
  const input = useRef(null);
  const [text, setText] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setSearch(text.trim()), 160);
    return () => clearTimeout(timer);
  }, [text]);

  const { data: categories = [] } = useLoad('categories', listCategories);
  const { data: products = [], error, loading } = useLoad(search && `search:${search.toLowerCase()}`, () => listProducts({ search, limit: SHOWN }));

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate(text.trim() ? `/shop?search=${encodeURIComponent(text.trim())}` : '/shop');
    close();
  };

  const handleClear = () => {
    setText('');
    setSearch('');
    input.current.focus();
  };

  return (
    <>
      <form onSubmit={handleSubmit} role="search" className="flex items-center gap-2 p-3 pb-0">
        <div className="relative min-w-0 flex-1">
          <input
            ref={input}
            data-autofocus
            // Not type="search", where Escape empties the box instead of closing the panel.
            type="text"
            role="searchbox"
            enterKeyHint="search"
            autoComplete="off"
            aria-label="Search the store"
            placeholder="What are you after?"
            value={text}
            onChange={(event) => setText(event.target.value)}
            className="title h-14 w-full rounded-[1.25rem] bg-wash pl-5 pr-12 text-xl text-ink outline-none placeholder:text-mute"
          />
          {text && (
            <button type="button" onClick={handleClear} aria-label="Clear" className="absolute right-1.5 top-1.5 grid h-11 w-11 place-items-center rounded-full">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
        <button type="submit" aria-label="See all results" className="grid h-14 w-14 flex-shrink-0 place-items-center rounded-[1.25rem] bg-accent text-on-accent transition active:scale-95">
          <ArrowRight className="h-6 w-6" aria-hidden="true" />
        </button>
      </form>

      <div className="overflow-y-auto overscroll-contain p-3">
        {!search ? (
          <>
            <ul className="no-bar -mx-3 mb-4 flex gap-2 overflow-x-auto px-3">
              {categories.map((category) => (
                <li key={category.id} className="flex-shrink-0">
                  <Link
                    to={`/shop?category=${category.slug}`}
                    style={roomStyle(category.tone)}
                    className="flex min-h-[2.75rem] items-center rounded-full bg-room px-4 font-semibold text-ink ring-1 ring-inset ring-white/20 transition active:scale-95"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Suggestions />
          </>
        ) : error ? (
          <p className="p-3">Search is not working right now. Please try again in a moment.</p>
        ) : products.length > 0 ? (
          <div className={`transition-opacity duration-200 ${loading ? 'opacity-60' : ''}`}><MiniCards label="Results" products={products} /></div>
        ) : (
          <p className="p-3">{loading ? 'Looking...' : `Nothing matches “${search}”. Try a shorter word.`}</p>
        )}
      </div>
    </>
  );
};

export default SearchPanel;
