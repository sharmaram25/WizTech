import { useParams } from 'react-router-dom';
import Avatar from '../components/ui/Avatar';
import Notice, { LoadError } from '../components/ui/Notice';
import Photo from '../components/ui/Photo';
import ProductCard from '../components/ui/ProductCard';
import Row from '../components/ui/Row';
import Skeleton from '../components/ui/Skeleton';
import { useLoad } from '../hooks/useLoad';
import { useTitle } from '../hooks/useTitle';
import { listProducts } from '../services/catalogue';
import { getArticle } from '../services/content';
import Markdown, { productsIn } from '../utils/markdown';
import { longDate } from '../utils/time';

const BlogPost = () => {
  const { slug } = useParams();
  const { data: article, error, reload } = useLoad(`article:${slug}`, () => getArticle(slug));
  const slugs = article ? productsIn(article.content) : [];
  const { data: products = [] } = useLoad(slugs.length > 0 ? `products:in:${slug}` : null, () => listProducts({ slugs }));

  useTitle(article?.title);

  if (!article) {
    return (
      <div className="shell py-6">
        {error ? (
          <LoadError what="This story" onRetry={reload} />
        ) : article === null ? (
          <Notice as="h1" title="This story is not here" action="All stories" to="/blog">It may have been taken down.</Notice>
        ) : (
          <Skeleton className="h-[75vh]" />
        )}
      </div>
    );
  }

  return (
    <article className="shell pt-4">
      <header className="mx-auto max-w-6xl">
        <p className="text-mute">{article.category}</p>
        <h1 className="display mt-3 text-[clamp(2.5rem,7vw,6.5rem)]">{article.title}</h1>
        <div className="my-8 flex items-center gap-3">
          <Avatar name={article.author_name} />
          <p className="leading-tight">
            <span className="block font-semibold">{article.author_name}</span>
            <span className="text-sm text-mute">{longDate(article.published_at)}</span>
          </p>
        </div>
        <Photo src={article.image_url} sizes="(min-width: 1152px) 72rem, 100vw" priority className="aspect-[4/3] w-full rounded-tile sm:aspect-[2/1]" />
      </header>
      <div className="mx-auto mt-10 max-w-[42rem] sm:mt-16">
        <Markdown>{article.content}</Markdown>
      </div>
      {products.length > 0 && (
        <section className="mt-20">
          <h2 className="display mb-8 text-[clamp(2.25rem,6vw,5rem)]">In this story</h2>
          <Row label="Products in this story">
            {products.map((product) => (
              <li key={product.id} className="w-[60vw] flex-shrink-0 snap-start sm:w-[17rem]">
                <ProductCard product={product} sizes="(min-width: 640px) 17rem, 60vw" />
              </li>
            ))}
          </Row>
        </section>
      )}
    </article>
  );
};

export default BlogPost;
