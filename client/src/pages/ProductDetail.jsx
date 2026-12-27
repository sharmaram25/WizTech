import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import AddLabel from '../components/ui/AddLabel';
import Button from '../components/ui/Button';
import DeliveryCheck from '../components/ui/DeliveryCheck';
import Notice, { LoadError } from '../components/ui/Notice';
import Photo from '../components/ui/Photo';
import PostCard from '../components/ui/PostCard';
import Price from '../components/ui/Price';
import ProductCard from '../components/ui/ProductCard';
import ProductReviews from '../components/ui/ProductReviews';
import Quantity from '../components/ui/Quantity';
import Rating from '../components/ui/Rating';
import Row from '../components/ui/Row';
import SaveButton from '../components/ui/SaveButton';
import { ProductSkeleton } from '../components/ui/Skeleton';
import { useAdd } from '../hooks/useAdd';
import { useLoad } from '../hooks/useLoad';
import { useRoom } from '../hooks/useRoom';
import { useTitle } from '../hooks/useTitle';
import { listProducts } from '../services/catalogue';
import { listPostsAbout } from '../services/community';
import { MAX_PER_ITEM } from '../store/cartStore';
import useDockStore from '../store/dockStore';
import useSeenStore from '../store/seenStore';
import { prefersStill } from '../utils/motion';
import { productRequest } from '../utils/requests';

const LOW_STOCK = 15;

const nameSize = (name) => {
  const longest = Math.max(...name.split(' ').map((word) => word.length));
  return `min(${118 / longest}vw, max(3rem, ${58 / longest}vw), 7rem)`;
};

const ProductDetail = () => {
  const { slug } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const { data, error, reload } = useLoad(...productRequest(slug));
  // The card that was tapped already knows most of this, so the page draws at once.
  const product = data ?? (state?.product?.slug === slug ? state.product : undefined);

  const [quantity, setQuantity] = useState(1);
  const [photo, setPhoto] = useState(0);
  const mainPhoto = useRef(null);
  const buyButton = useRef(null);
  const [isBuyInView, setIsBuyInView] = useState(true);
  const [isAdded, addToBag] = useAdd();
  const setOffer = useDockStore((dock) => dock.setOffer);
  const see = useSeenStore((seen) => seen.see);
  const canBuy = product?.stock > 0;

  const { data: posts = [] } = useLoad(product && `posts:about:${product.id}`, () => listPostsAbout(product.id));
  const { data: related = [] } = useLoad(product && `related:${product.id}`, () =>
    listProducts({ category: product.categorySlug, excludeId: product.id, limit: 8 })
  );

  useRoom(product?.tone);
  useTitle(product?.name);

  useEffect(() => {
    if (data) see(slug);
  }, [data, slug, see]);

  // Whenever the buy button is out of sight, or behind the dock, the dock offers the product.
  useEffect(() => {
    if (!canBuy) return undefined;
    const observer = new IntersectionObserver((entries) => setIsBuyInView(entries.at(-1).isIntersecting), {
      rootMargin: '0px 0px -96px 0px'
    });
    observer.observe(buyButton.current);
    return () => observer.disconnect();
  }, [canBuy]);

  useEffect(() => setOffer(canBuy && !isBuyInView ? product : null), [canBuy, isBuyInView, product, setOffer]);
  useEffect(() => () => setOffer(null), [setOffer]);

  if (!product && !error && data === undefined) return <ProductSkeleton />;
  if (!product) {
    return (
      <div className="shell py-6">
        {error ? (
          <LoadError what="This product" onRetry={reload} />
        ) : (
          <Notice as="h1" title="We do not sell this any more" action="Go to the shop" to="/shop">It may have been renamed or taken off sale.</Notice>
        )}
      </div>
    );
  }

  const max = Math.min(product.stock, MAX_PER_ITEM);
  // Pages opened from a link elsewhere have nothing to go back to.
  const canGoBack = window.history.state?.idx > 0;

  const showReviews = () =>
    document.getElementById('reviews').scrollIntoView({ behavior: prefersStill() ? 'auto' : 'smooth' });

  return (
    <>
      <div className="shell grid gap-x-12 gap-y-4 lg:grid-cols-2 xl:gap-x-20">
        <div ref={mainPhoto} className="lg:sticky lg:top-4 lg:self-start">
          <Photo
            src={product.images[photo]}
            slug={product.slug}
            alt={product.name}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
            className="fade-down aspect-[4/5] max-h-[54svh] w-full rounded-t-tile lg:max-h-[84svh]"
          />
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-2" role="group" aria-label="Photos">
              {product.images.map((src, i) => (
                <button key={src} type="button" onClick={() => setPhoto(i)} aria-label={`Photo ${i + 1}`} aria-current={i === photo} className={`overflow-hidden rounded-2xl transition ${i === photo ? 'ring-[3px] ring-ink' : 'opacity-70'}`}>
                  <Photo src={src} sizes="64px" className="h-16 w-16" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={`relative lg:mt-0 ${product.images.length > 1 ? 'mt-3' : '-mt-14'} lg:flex lg:min-h-[84svh] lg:flex-col lg:justify-center`}>
          <div className="mb-3 flex items-center gap-4">
            {canGoBack && (
              <button type="button" onClick={() => navigate(-1)} aria-label="Back" className="grid h-11 w-11 place-items-center rounded-full bg-wash transition hover:-translate-x-1">
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
            <Link to={`/shop?category=${product.categorySlug}`} className="flex min-h-[2.75rem] items-center font-semibold underline-offset-4 hover:underline">{product.category}</Link>
            {product.reviewCount > 0 && (
              <button type="button" onClick={showReviews} className="flex min-h-[2.75rem] items-center"><Rating value={product.rating} count={product.reviewCount} /></button>
            )}
          </div>
          <h1 className="display" style={{ fontSize: nameSize(product.name) }}>{product.name}</h1>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed sm:text-xl">{product.description}</p>

          <p className="title mt-7 text-4xl"><Price product={product} /></p>

          <div ref={buyButton} className="mt-5 flex flex-wrap items-center gap-3">
            {product.stock > 0 ? (
              <>
                <Quantity name={product.name} value={quantity} max={max} onChange={setQuantity} />
                <Button size="lg" onClick={() => addToBag(product, mainPhoto.current.querySelector('img'), quantity)} className="flex-1 sm:flex-none"><AddLabel isAdded={isAdded}>Add to bag</AddLabel></Button>
              </>
            ) : (
              <p className="title text-2xl">Sold out for now</p>
            )}
            <SaveButton product={product} className="h-[3.75rem] w-[3.75rem] bg-wash" />
          </div>
          {product.stock > 0 && <DeliveryCheck className="mt-4" />}
          <p className="mt-4 text-mute">
            {product.stock > 0 && product.stock <= LOW_STOCK && <strong className="font-semibold text-ink">{`${product.stock} left. `}</strong>}
            Free delivery across India, and 10 days to change your mind.
          </p>

          {product.features?.length > 0 && (
            <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {product.features.map((feature) => (
                <li key={feature} className="flex gap-3 font-semibold">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0" strokeWidth={3} aria-hidden="true" /> {feature}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="shell mt-16 space-y-20 sm:mt-24 sm:space-y-28">
        {product.specifications && Object.keys(product.specifications).length > 0 && (
          <section aria-label="Specifications">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] lg:gap-x-8">
              {Object.entries(product.specifications).map(([name, value]) => (
                <div key={name} className="flex flex-col-reverse justify-end border-t-[3px] border-ink pt-3">
                  <dd className="title text-2xl sm:text-4xl">{value}</dd>
                  <dt className="mb-1 text-mute">{name}</dt>
                </div>
              ))}
            </dl>
          </section>
        )}

        {posts.length > 0 && (
          <section>
            <h2 className="display mb-8 text-[clamp(2.25rem,6vw,5rem)]">Seen in the wild</h2>
            <div className="sheet grid items-start gap-2 rounded-[2.25rem] p-2 md:grid-cols-2">
              {posts.map((post) => <PostCard key={post.id} post={post} />)}
            </div>
          </section>
        )}

        <ProductReviews product={product} />

        {related.length > 0 && (
          <section>
            <h2 className="display mb-8 text-[clamp(2.25rem,6vw,5rem)]">More {product.category.toLowerCase().replace('smart tvs', 'smart TVs')}</h2>
            <Row label={`More ${product.category}`}>
              {related.map((item) => (
                <li key={item.id} className="w-[60vw] flex-shrink-0 snap-start sm:w-[17rem]">
                  <ProductCard product={item} sizes="(min-width: 640px) 17rem, 60vw" />
                </li>
              ))}
            </Row>
          </section>
        )}
      </div>
    </>
  );
};

export default ProductDetail;
