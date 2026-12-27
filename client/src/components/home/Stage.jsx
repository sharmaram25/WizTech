import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { useAdd } from '../../hooks/useAdd';
import { useRoom } from '../../hooks/useRoom';
import useDockStore from '../../store/dockStore';
import { roomStyle } from '../../utils/colour';
import { prefersStill, rememberPhoto } from '../../utils/motion';
import { STAGE_SIZES } from '../../utils/photo';
import AddLabel from '../ui/AddLabel';
import Button from '../ui/Button';
import Photo from '../ui/Photo';
import Price from '../ui/Price';
import Skeleton from '../ui/Skeleton';

const SECONDS_EACH = 6;
const SWIPE = 45;

const frame = 'relative -mt-16 flex min-h-[min(100svh,52rem)] flex-col justify-end sm:-mt-20 lg:min-h-[min(100svh,60rem)]';
const words = 'shell relative z-10 pb-[calc(var(--dock-space)+0.5rem)]';

// Fits the longest word of a name on one line, on any screen.
const nameSize = (name) => {
  const longest = Math.max(...name.split(' ').map((word) => word.length));
  return `min(${118 / longest}vw, max(8.2vw, 3.6rem), 9rem)`;
};

const Stage = ({ products }) => {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => !prefersStill());
  const [changedItself, setChangedItself] = useState(false);
  const [isAdded, addToBag] = useAdd();
  const isDockOpen = useDockStore((state) => Boolean(state.panel));
  const photos = useRef(null);
  const startX = useRef(null);
  const count = products.length;
  const product = products[index % count];

  useRoom(product.tone);

  useEffect(() => {
    if (!isPlaying || isDockOpen || count < 2) return undefined;
    const timer = setInterval(() => {
      // Holds still while the visitor is further down the page or in another tab.
      if (document.hidden || window.scrollY > window.innerHeight / 2) return;
      setChangedItself(true);
      setIndex((current) => (current + 1) % count);
    }, SECONDS_EACH * 1000);
    return () => clearInterval(timer);
  }, [isPlaying, isDockOpen, count]);

  const show = (next) => {
    setIsPlaying(false);
    setChangedItself(false);
    setIndex((next + count) % count);
  };

  const handleAdd = () => {
    setIsPlaying(false);
    addToBag(product, photos.current.querySelector('[data-photo]'));
  };

  // The photo leans the way a finger pulls it, then the next one takes over.
  const lean = (distance) => {
    photos.current.style.translate = distance ? `${distance * 0.3}px` : '';
    photos.current.style.transition = distance ? 'none' : '';
  };

  const handlePointerMove = (event) => {
    if (startX.current !== null && event.pointerType === 'touch') lean(event.clientX - startX.current);
  };

  const handlePointerEnd = (event) => {
    if (startX.current === null) return;
    const distance = event.type === 'pointerup' ? event.clientX - startX.current : 0;
    startX.current = null;
    lean(0);
    if (Math.abs(distance) > SWIPE) show(index + (distance < 0 ? 1 : -1));
  };

  // The one on screen, and its neighbours so that they are ready.
  const isNear = (i) => [0, 1, count - 1].includes((i - index + count) % count);

  return (
    <section
      aria-label="Featured products"
      onClick={rememberPhoto}
      onPointerDown={(event) => { startX.current = event.clientX; }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className={`${frame} touch-pan-y select-none overflow-clip`}
    >
      <div ref={photos} className="absolute inset-x-0 top-0 h-[68%] transition-[translate] duration-500 ease-spring lg:left-auto lg:h-full lg:w-[66%]" aria-hidden="true">
        {products.map((item, i) => isNear(i) && (
          <div
            key={item.id}
            className="absolute inset-0 transition duration-700 ease-spring"
            style={{ opacity: i === index ? 1 : 0, transform: i === index ? 'none' : 'scale(1.06)' }}
          >
            <Photo
              src={item.image}
              slug={i === index ? item.slug : undefined}
              sizes={STAGE_SIZES}
              // Only the first. The others must not hold up the change while they are decoded.
              priority={i === 0}
              className="stage-photo h-full w-full"
            />
          </div>
        ))}
      </div>

      <div className={words}>
        <div key={product.id} aria-live={isPlaying ? 'off' : 'polite'} className={changedItself ? 'settle' : ''}>
          <h2 className="display animate-open" style={{ fontSize: nameSize(product.name) }}>
            {product.name.split(' ').map((word, i) => <span key={i} className="block">{word}</span>)}
          </h2>
          <p className="mt-4 line-clamp-2 max-w-[26rem] animate-rise text-lg leading-snug [animation-delay:80ms] sm:mt-6 sm:line-clamp-3">
            {product.description}
          </p>
          <div className="mt-5 flex animate-rise flex-wrap items-center gap-2 [animation-delay:140ms] sm:mt-7">
            <Button onClick={handleAdd} disabled={product.stock === 0}>
              {product.stock === 0 ? 'Sold out' : <AddLabel isAdded={isAdded}>Add for <Price product={{ price: product.price }} /></AddLabel>}
            </Button>
            <Button to={`/product/${product.slug}`} state={{ product }} variant="quiet">
              Take a look <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="mt-5 flex items-center sm:mt-8" role="group" aria-label="Choose a product">
          {products.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => show(i)}
              aria-label={item.name}
              aria-current={i === index}
              className="grid h-11 place-items-center px-1 first:-ml-1"
            >
              <span className="block rounded-full bg-ink p-0.5">
                <span
                  style={roomStyle(item.tone)}
                  className={`block h-6 rounded-full bg-room transition-[width] duration-500 ease-spring ${i === index ? 'w-14' : 'w-6'}`}
                />
              </span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? 'Stop changing products' : 'Change products automatically'}
            className="ml-1 grid h-11 w-11 place-items-center rounded-full"
          >
            {isPlaying ? <Pause className="h-5 w-5 fill-current" aria-hidden="true" /> : <Play className="h-5 w-5 fill-current" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </section>
  );
};

// The same size as the real thing, so nothing moves when that arrives.
export const StageSkeleton = () => (
  <div className={frame}>
    <div className={`${words} space-y-5`}>
      <Skeleton className="h-36 max-w-md sm:h-56 sm:max-w-2xl" />
      <Skeleton className="h-14 max-w-sm" />
      <Skeleton className="h-12 max-w-xs" />
      <Skeleton className="h-11 max-w-[16rem]" />
    </div>
  </div>
);

export default Stage;
