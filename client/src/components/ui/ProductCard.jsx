import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import useCartStore from '../../store/cartStore';
import { roomStyle } from '../../utils/colour';
import { flyToBag, rememberPhoto } from '../../utils/motion';
import { prefetchProduct } from '../../utils/prefetch';
import Photo from './Photo';
import Price from './Price';

const ProductCard = ({ product, sizes = '(min-width: 900px) 25vw, 50vw', priority, className = '' }) => {
  const add = useCartStore((state) => state.add);
  const prefetch = () => prefetchProduct(product.slug);

  const handleAdd = (event) => {
    add(product);
    flyToBag(event.currentTarget.closest('article').querySelector('[data-photo]'));
  };

  return (
    <article
      style={{ ...roomStyle(product.tone), containerType: 'inline-size' }}
      onClick={rememberPhoto}
      onPointerEnter={prefetch}
      onFocus={prefetch}
      className={`group relative flex aspect-[3/4] min-h-full flex-col justify-end overflow-hidden rounded-tile bg-room text-ink ${className}`}
    >
      <Photo
        src={product.image}
        slug={product.slug}
        sizes={sizes}
        priority={priority}
        className="fade-down absolute inset-x-0 top-0 h-[82%] w-full"
      />
      <div className="relative flex items-end gap-2 p-[clamp(0.875rem,7cqi,1.75rem)]">
        <div className="min-w-0 flex-1">
          <h3 className="title text-[clamp(1.05rem,9.5cqi,3.25rem)] leading-none">
            <Link
              to={`/product/${product.slug}`}
              state={{ product }}
              className="stretch block after:absolute after:inset-0 after:rounded-tile focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:-outline-offset-4"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-2 text-[clamp(0.875rem,5cqi,1.125rem)]">
            {product.stock > 0 ? <Price product={product} /> : <span className="font-semibold">Sold out</span>}
          </p>
        </div>
        {product.stock > 0 && (
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to your bag`}
            className="relative z-10 grid h-11 w-11 flex-shrink-0 place-items-center rounded-full bg-ink text-room transition duration-300 ease-spring hover:rotate-90 active:scale-90"
          >
            <Plus className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
};

export default ProductCard;
