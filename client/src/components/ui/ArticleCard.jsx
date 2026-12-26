import { Link } from 'react-router-dom';
import { longDate } from '../../utils/time';
import Photo from './Photo';

const ArticleCard = ({ article, large = false }) => (
  <article className={`group relative ${large ? 'grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-10' : ''}`}>
    <div className="overflow-hidden rounded-tile">
      <Photo
        src={article.image_url}
        sizes={large ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
        priority={large}
        className={`w-full transition-transform duration-700 ease-spring group-hover:scale-[1.03] ${large ? 'aspect-[4/3]' : 'aspect-[3/2]'}`}
      />
    </div>
    <div className={large ? '' : 'mt-4'}>
      <p className="text-sm text-mute">{article.category}, {longDate(article.published_at)}</p>
      <h3 className={`title mt-2 ${large ? 'text-3xl sm:text-5xl' : 'text-2xl'}`}>
        <Link to={`/blog/${article.slug}`} className="after:absolute after:inset-0 after:rounded-tile focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px]">
          {article.title}
        </Link>
      </h3>
      <p className={`mt-3 text-mute ${large ? 'max-w-prose text-lg' : 'line-clamp-3'}`}>{article.excerpt}</p>
      <p className="mt-3 text-sm font-semibold">{article.author_name}</p>
    </div>
  </article>
);

export default ArticleCard;
