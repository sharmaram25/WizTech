import Notice, { LoadError } from '../components/ui/Notice';
import ProductCard from '../components/ui/ProductCard';
import { MosaicSkeleton } from '../components/ui/Skeleton';
import { useLoad } from '../hooks/useLoad';
import { useTitle } from '../hooks/useTitle';
import { listProducts } from '../services/catalogue';
import useSavedStore from '../store/savedStore';

const Saved = () => {
  const ids = useSavedStore((state) => state.ids);
  const { data, error, reload } = useLoad(ids.length > 0 ? `saved:${[...ids].sort()}` : null, () => listProducts({ ids }));
  const products = (data ?? []).filter(({ id }) => ids.includes(id)).sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));

  useTitle('Saved');

  return (
    <div className="shell pt-4">
      <h1 className="display mb-8 text-[clamp(3rem,11vw,10rem)]">Saved</h1>
      {ids.length === 0 ? (
        <Notice title="Nothing saved yet" action="Go to the shop" to="/shop">Tap the heart on anything you want to come back to. It will wait here.</Notice>
      ) : error && !data ? (
        <LoadError what="Your saved things" onRetry={reload} />
      ) : !data ? (
        <MosaicSkeleton count={Math.min(ids.length, 5)} />
      ) : (
        <div className="mosaic">
          {products.map((product, i) => <ProductCard key={product.id} product={product} sizes={i % 5 ? undefined : '(min-width: 900px) 50vw, 100vw'} />)}
        </div>
      )}
    </div>
  );
};

export default Saved;
