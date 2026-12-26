import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { useRoom } from '../../hooks/useRoom';
import useCartStore from '../../store/cartStore';
import { roomStyle } from '../../utils/colour';
import { flyToBag, prefersStill, rememberPhoto } from '../../utils/motion';
import { prefetchProduct } from '../../utils/prefetch';
import Button from '../ui/Button';
import Photo from '../ui/Photo';
import Price from '../ui/Price';

const SECONDS_EACH = 6;
const SWIPE = 45;

// Fits the longest word of a name on one line, on any screen.
const nameSize = (name) => {
  const longest = Math.max(...name.split(' ').map((word) => word.length));
  return `min(${118 / longest}vw, max(8.2vw, 3.6rem), 9rem)`;
};

const Stage = ({ products }) => {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => !prefersStill());
  const add = useCartStore((state) => state.add);
  const section = useRef(null);
  const startX = useRef(null);
  const count = products.length;
  const product = products[index % count];

  useRoom(product.tone);

  useEffect(() => {
    if (!isPlaying || count < 2) return undefined;
    const timer = setInterval(() => {
      // Holds still while the visitor is further down the page or in another tab.
      if (!document.hidden && window.scrollY < window.innerHeight / 2) setIndex((current) => (current + 1) % count);
    }, SECONDS_EACH * 1000);
    return () => clearInterval(timer);
  }, [isPlaying, count]);

  const show = (next) => {
    setIsPlaying(false);
    setIndex((next + count) % count);
  };

  const handlePointerUp = (event) => {
    if (startX.current === null) return;
    const distance = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(distance) > SWIPE) show(index + (distance < 0 ? 1 : -1));
  };

  const handleAdd = () => {
    add(product);
    flyToBag(section.current.querySelector('[data-photo]'));
  };

  // The one on screen, and its neighbours so that they are ready.
  const isNear = (i) => [0, 1, count - 1].includes((i - index + count) % count);

  return (
    <section
      ref={section}
      aria-label="Featured products"
      onClick={rememberPhoto}
      onPointerDown={(event) => { startX.current = event.clientX; }}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => { startX.current = null; }}
      className="relative -mt-16 flex min-h-[min(100svh,52rem)] touch-pan-y select-none flex-col justify-end overflow-clip sm:-mt-20 lg:min-h-[min(100svh,60rem)]"
    >
      <div className="absolute inset-x-0 top-0 h-[68%] lg:left-auto lg:h-full lg:w-[66%]" aria-hidden="true">
        {products.map((item, i) => isNear(i) && (
          <div
            key={item.id}
            className="absolute inset-0 transition duration-700 ease-spring"
            style={{ opacity: i === index ? 1 : 0, transform: i === index ? 'none' : 'scale(1.06)' }}
          >
            <Photo
              src={item.image}
              slug={i === index ? item.slug : undefined}
              sizes="(min-width: 1024px) 66vw, 100vw"
              priority={i === index}
              className="stage-photo h-full w-full"
            />
          </div>
        ))}
      </div>

      <div className="shell relative z-10 pb-[calc(var(--dock-space)+0.5rem)]">
        <div key={product.id} aria-live={isPlaying ? 'off' : 'polite'}>
          <h2 className="display animate-open" style={{ fontSize: nameSize(product.name) }}>
            {product.name.split(' ').map((word, i) => <span key={i} className="block">{word}</span>)}
          </h2>
          <p className="mt-4 line-clamp-2 max-w-[26rem] animate-rise text-lg leading-snug [animation-delay:80ms] sm:mt-6 sm:line-clamp-3">
            {product.description}
          </p>
          <div className="mt-5 flex animate-rise flex-wrap items-center gap-2 [animation-delay:140ms] sm:mt-7">
            <Button onClick={handleAdd} disabled={product.stock === 0}>
              {product.stock === 0 ? 'Sold out' : <>Add for <Price product={{ price: product.price }} /></>}
            </Button>
            <Button
              to={`/product/${product.slug}`}
              state={{ product }}
              variant="quiet"
              onPointerEnter={() => prefetchProduct(product.slug)}
            >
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

export default Stage;
