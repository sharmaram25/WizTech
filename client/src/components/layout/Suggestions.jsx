import { useLoad } from '../../hooks/useLoad';
import { listProducts } from '../../services/catalogue';
import useSeenStore from '../../store/seenStore';
import { MiniCards } from '../ui/MiniCard';
import Skeleton from '../ui/Skeleton';

const heading = 'mb-2 px-1 font-semibold';

// Somewhere to go from an empty search or an empty bag: what you looked at, then favourites.
const Suggestions = ({ popular = 3 }) => {
  const slugs = useSeenStore((state) => state.slugs).slice(0, 3);
  const { data: seen = [] } = useLoad(slugs.length > 0 ? `seen:${slugs}` : null, async () => {
    const products = await listProducts({ slugs });
    return products.sort((a, b) => slugs.indexOf(a.slug) - slugs.indexOf(b.slug));
  });
  const { data: favourites } = useLoad('popular', () => listProducts({ limit: 9 }));
  const fresh = (favourites ?? []).filter((product) => !slugs.includes(product.slug)).slice(0, popular);

  return (
    <div className="space-y-4">
      {seen.length > 0 && (
        <div>
          <p className={heading}>You looked at</p>
          <MiniCards label="You looked at" products={seen} />
        </div>
      )}
      {!favourites ? (
        <Skeleton className="h-44" />
      ) : (
        <div>
          <p className={heading}>Popular now</p>
          <MiniCards label="Popular" products={fresh} />
        </div>
      )}
    </div>
  );
};

export default Suggestions;
