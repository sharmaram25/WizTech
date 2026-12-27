import { Link } from 'react-router-dom';
import { roomStyle } from '../../utils/colour';
import { rememberPhoto } from '../../utils/motion';
import Photo from './Photo';
import Price from './Price';

// A product, small enough for three side by side in the dock.
const MiniCard = ({ product }) => (
  <Link
    to={`/product/${product.slug}`}
    state={{ product }}
    onClick={rememberPhoto}
    style={roomStyle(product.tone)}
    className="flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-room text-ink ring-1 ring-inset ring-white/15 transition duration-300 ease-spring focus-visible:-outline-offset-4 active:scale-95"
  >
    <Photo src={product.image} slug={product.slug} sizes="160px" className="fade-down aspect-square w-full" />
    <span className="flex flex-1 flex-col px-3 pb-3 text-sm leading-tight">
      <span className="flex-1 font-semibold">{product.name}</span>
      <Price product={{ price: product.price }} className="mt-1" />
    </span>
  </Link>
);

export const MiniCards = ({ label, products }) => (
  <ul className="grid grid-cols-3 gap-2" aria-label={label}>
    {products.map((product) => <li key={product.id}><MiniCard product={product} /></li>)}
  </ul>
);

export default MiniCard;
