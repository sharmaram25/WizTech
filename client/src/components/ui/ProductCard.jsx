import { Link } from 'react-router-dom';
import { Check, Plus } from 'lucide-react';
import { useAdd } from '../../hooks/useAdd';
import { roomStyle } from '../../utils/colour';
import { rememberPhoto } from '../../utils/motion';
import Photo from './Photo';
import Price from './Price';
import SaveButton from './SaveButton';

const ProductCard = ({ product, sizes = '(min-width: 900px) 25vw, 50vw', priority, className = '' }) => {
  const [isAdded, addToBag] = useAdd();
  const Icon = isAdded ? Check : Plus;

  return (
    <article
      style={{ ...roomStyle(product.tone), containerType: 'inline-size' }}
      onClick={rememberPhoto}
      className={`group relative flex aspect-[3/4] min-h-full flex-col justify-end overflow-hidden rounded-tile bg-room text-ink ${className}`}
    >
      <Photo
        src={product.image}
        slug={product.slug}
        sizes={sizes}
        priority={priority}
        className="fade-down absolute inset-x-0 top-0 h-[82%] w-full"
      />
      <SaveButton product={product} className="absolute right-2 top-2 z-10 h-11 w-11 bg-room/70 backdrop-blur-sm" />
      <div className="relative p-[clamp(0.75rem,7cqi,1.75rem)]">
        <h3 className="title text-[clamp(1.05rem,9.5cqi,3.25rem)] leading-none">
          <Link
            to={`/product/${product.slug}`}
            state={{ product }}
            className="stretch block after:absolute after:inset-0 after:rounded-tile focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:-outline-offset-4"
          >
            {product.name}
          </Link>
        </h3>
        <div className="mt-1 flex min-h-[2.75rem] items-center justify-between gap-1 text-[clamp(0.8125rem,5cqi,1.125rem)] leading-tight">
          {product.stock > 0 ? <Price product={product} className="min-w-0" /> : <span className="font-semibold">Sold out</span>}
          {product.stock > 0 && (
            <button
              type="button"
              onClick={(event) => addToBag(product, event.currentTarget.closest('article').querySelector('[data-photo]'))}
              aria-label={`Add ${product.name} to your bag`}
              className={`relative z-10 grid h-11 w-11 flex-shrink-0 place-items-center rounded-full bg-ink text-room transition duration-300 ease-spring active:scale-90 ${isAdded ? '' : 'hover:rotate-90'}`}
            >
              <Icon key={String(isAdded)} className={`h-5 w-5 ${isAdded ? 'animate-bump' : ''}`} strokeWidth={isAdded ? 3 : 2.5} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
