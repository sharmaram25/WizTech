import Doors from '../components/home/Doors';
import Stage from '../components/home/Stage';
import ArticleCard from '../components/ui/ArticleCard';
import { LoadError } from '../components/ui/Notice';
import PostCard from '../components/ui/PostCard';
import ProductCard from '../components/ui/ProductCard';
import QuoteCard from '../components/ui/QuoteCard';
import Row, { SectionHead } from '../components/ui/Row';
import Skeleton from '../components/ui/Skeleton';
import { useLoad } from '../hooks/useLoad';
import { useTitle } from '../hooks/useTitle';
import { listCategories, listProducts, listTopReviews } from '../services/catalogue';
import { listPostsWithPhotos } from '../services/community';
import { listArticles } from '../services/content';
import useSettingsStore from '../store/settingsStore';
import { vividness } from '../utils/colour';

// The stage opens with the most colourful of the featured products.
const loadStage = async () => {
  const products = await listProducts({ featured: true, limit: 20 });
  return products.filter((product) => product.image).sort((a, b) => vividness(b.tone) - vividness(a.tone)).slice(0, 7);
};

const Home = () => {
  const { name, tagline } = useSettingsStore((state) => state.settings);
  const featured = useLoad('home:stage', loadStage);
  const { data: categories = [] } = useLoad('categories', listCategories);
  const { data: onSale = [] } = useLoad('home:sale', () => listProducts({ onSale: true, limit: 12 }));
  const { data: newest = [] } = useLoad('home:newest', () => listProducts({ sort: 'newest', limit: 10 }));
  const { data: posts = [] } = useLoad('home:posts', () => listPostsWithPhotos(3));
  const { data: reviews = [] } = useLoad('home:reviews', () => listTopReviews(8));
  const { data: articles = [] } = useLoad('home:articles', () => listArticles(3));

  useTitle();

  return (
    <>
      <h1 className="sr-only">{name}: {tagline}</h1>

      {featured.data?.length > 0 ? (
        <Stage products={featured.data} />
      ) : featured.error ? (
        <div className="shell pb-8"><LoadError what="The shop" onRetry={featured.reload} /></div>
      ) : (
        !featured.data && <div className="shell pb-8"><Skeleton className="h-[75svh]" /></div>
      )}

      <div className="sheet relative z-10 -mb-28 rounded-t-[2.5rem] pb-40 pt-14 sm:-mb-36 sm:pb-52 sm:pt-20">
        <div className="shell space-y-20 sm:space-y-28">
          <section aria-labelledby="home-tagline">
            <h2 id="home-tagline" className="display mb-8 max-w-[14ch] text-[clamp(2.75rem,8.5vw,8rem)] sm:mb-12">{tagline}</h2>
            {categories.length > 0 ? <Doors categories={categories} /> : <Skeleton className="h-[34rem]" />}
          </section>

          {onSale.length > 0 && (
            <section>
              <SectionHead title="Less than usual" to="/shop?sale=1" link="Everything on sale" />
              <Row label="On sale">
                {onSale.map((product) => (
                  <li key={product.id} className="w-[68vw] flex-shrink-0 snap-start sm:w-[19rem]">
                    <ProductCard product={product} sizes="(min-width: 640px) 19rem, 68vw" />
                  </li>
                ))}
              </Row>
            </section>
          )}

          {newest.length > 0 && (
            <section>
              <SectionHead title="Just in" to="/shop?sort=newest" link="All new products" />
              <div className="mosaic">
                {newest.map((product, i) => (
                  <ProductCard key={product.id} product={product} sizes={i % 5 ? undefined : '(min-width: 900px) 50vw, 100vw'} />
                ))}
              </div>
            </section>
          )}

          {posts.length > 0 && (
            <section>
              <SectionHead title="Out in the world" to="/social" link="Visit the community" />
              <div className="grid items-start gap-2 md:grid-cols-3">
                {posts.map((post) => <PostCard key={post.id} post={post} />)}
              </div>
            </section>
          )}

          {reviews.length > 0 && (
            <section>
              <SectionHead title="In their words" />
              <Row label="Reviews">
                {reviews.map((review) => (
                  <li key={review.id} className="w-[84vw] flex-shrink-0 snap-start sm:w-[26rem]">
                    <QuoteCard review={review} />
                  </li>
                ))}
              </Row>
            </section>
          )}

          {articles.length > 0 && (
            <section>
              <SectionHead title="Worth a read" to="/blog" link="The journal" />
              <div className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {articles.map((article) => <ArticleCard key={article.id} article={article} />)}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
};

export default Home;
