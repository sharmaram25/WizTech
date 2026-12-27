import Doors from '../components/home/Doors';
import Stage, { StageSkeleton } from '../components/home/Stage';
import ArticleCard from '../components/ui/ArticleCard';
import { LoadError } from '../components/ui/Notice';
import PostCard from '../components/ui/PostCard';
import ProductCard from '../components/ui/ProductCard';
import QuoteCard from '../components/ui/QuoteCard';
import Row, { SectionHead } from '../components/ui/Row';
import Skeleton, { MosaicSkeleton, RowSkeleton, Skeletons } from '../components/ui/Skeleton';
import { useLoad } from '../hooks/useLoad';
import { useTitle } from '../hooks/useTitle';
import { listCategories, listProducts, listStage, listTopReviews } from '../services/catalogue';
import { listPostsWithPhotos } from '../services/community';
import { listArticles } from '../services/content';
import useSettingsStore from '../store/settingsStore';

// One part of the page. Shows its shape while it loads, and nothing at all if it is empty.
const Shelf = ({ title, to, link, request, skeleton, children }) => {
  const { data, error } = useLoad(...request);

  if (error || data?.length === 0) return null;
  return (
    <section>
      <SectionHead title={title} to={to} link={link} />
      {data ? children(data) : skeleton}
    </section>
  );
};

const Home = () => {
  const { name, tagline } = useSettingsStore((state) => state.settings);
  const featured = useLoad('home:stage', listStage);
  const { data: categories = [] } = useLoad('categories', listCategories);

  useTitle();

  return (
    <>
      <h1 className="sr-only">{name}: {tagline}</h1>

      {featured.data?.length > 0 ? (
        <Stage products={featured.data} />
      ) : featured.error ? (
        <div className="shell pb-8"><LoadError what="The shop" onRetry={featured.reload} /></div>
      ) : (
        !featured.data && <StageSkeleton />
      )}

      <div className="sheet relative z-10 -mb-28 rounded-t-[2.5rem] pb-40 pt-14 sm:-mb-36 sm:pb-52 sm:pt-20">
        <div className="shell space-y-20 sm:space-y-28">
          <section aria-labelledby="home-tagline">
            <h2 id="home-tagline" className="display mb-8 max-w-[14ch] text-[clamp(2.75rem,8.5vw,8rem)] sm:mb-12">{tagline}</h2>
            {categories.length > 0 ? <Doors categories={categories} /> : <Skeleton className="h-[34rem]" />}
          </section>

          <Shelf
            title="Less than usual"
            to="/shop?sale=1"
            link="Everything on sale"
            request={['home:sale', () => listProducts({ onSale: true, limit: 12 })]}
            skeleton={<RowSkeleton className="aspect-[3/4] w-[68vw] sm:w-[19rem]" />}
          >
            {(products) => (
              <Row label="On sale">
                {products.map((product) => (
                  <li key={product.id} className="w-[68vw] flex-shrink-0 snap-start sm:w-[19rem]">
                    <ProductCard product={product} sizes="(min-width: 640px) 19rem, 68vw" />
                  </li>
                ))}
              </Row>
            )}
          </Shelf>

          <Shelf
            title="Just in"
            to="/shop?sort=newest"
            link="All new products"
            request={['home:newest', () => listProducts({ sort: 'newest', limit: 10 })]}
            skeleton={<MosaicSkeleton />}
          >
            {(products) => (
              <div className="mosaic">
                {products.map((product, i) => (
                  <ProductCard key={product.id} product={product} sizes={i % 5 ? undefined : '(min-width: 900px) 50vw, 100vw'} />
                ))}
              </div>
            )}
          </Shelf>

          <Shelf
            title="Out in the world"
            to="/social"
            link="Visit the community"
            request={['home:posts', () => listPostsWithPhotos(3)]}
            skeleton={<div className="grid gap-2 md:grid-cols-3"><Skeletons count={3} className="h-[32rem]" /></div>}
          >
            {(posts) => (
              <div className="grid items-start gap-2 md:grid-cols-3">
                {posts.map((post) => <PostCard key={post.id} post={post} />)}
              </div>
            )}
          </Shelf>

          <Shelf
            title="In their words"
            request={['home:reviews', () => listTopReviews(8)]}
            skeleton={<RowSkeleton className="h-64 w-[84vw] sm:w-[26rem]" />}
          >
            {(reviews) => (
              <Row label="Reviews">
                {reviews.map((review) => (
                  <li key={review.id} className="w-[84vw] flex-shrink-0 snap-start sm:w-[26rem]">
                    <QuoteCard review={review} />
                  </li>
                ))}
              </Row>
            )}
          </Shelf>

          <Shelf
            title="Worth a read"
            to="/blog"
            link="The journal"
            request={['home:articles', () => listArticles(3)]}
            skeleton={<div className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"><Skeletons count={3} className="aspect-[3/2]" /></div>}
          >
            {(articles) => (
              <div className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {articles.map((article) => <ArticleCard key={article.id} article={article} />)}
              </div>
            )}
          </Shelf>
        </div>
      </div>
    </>
  );
};

export default Home;
