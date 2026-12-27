import { useState } from 'react';
import ArticleCard from '../components/ui/ArticleCard';
import Notice, { LoadError } from '../components/ui/Notice';
import Skeleton, { Skeletons, TextSkeleton } from '../components/ui/Skeleton';
import { useLoad } from '../hooks/useLoad';
import { useTitle } from '../hooks/useTitle';
import { articlesRequest } from '../utils/requests';

const Blog = () => {
  const { data: articles, error, reload } = useLoad(...articlesRequest());
  const [category, setCategory] = useState(null);

  useTitle('Journal');

  const categories = [...new Set((articles ?? []).map((article) => article.category))];
  const [first, ...rest] = (articles ?? []).filter((article) => !category || article.category === category);

  return (
    <div className="shell pt-4">
      <h1 className="display text-[clamp(3rem,11vw,10rem)]">Journal</h1>
      <div className="no-bar -mx-4 mb-10 mt-6 flex gap-2 overflow-x-auto px-4 sm:-mx-8 sm:px-8" role="group" aria-label="Topics">
        {[null, ...categories].map((item) => (
          <button
            key={item ?? 'all'}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={`min-h-[2.75rem] flex-shrink-0 rounded-full px-4 font-semibold transition active:scale-95 ${category === item ? 'bg-ink text-room' : 'bg-wash hover:bg-line'}`}
          >
            {item ?? 'All stories'}
          </button>
        ))}
      </div>

      {error ? (
        <LoadError what="Stories" onRetry={reload} />
      ) : !articles ? (
        <div className="min-h-screen">
          <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-10">
            <Skeleton className="aspect-[4/3]" />
            <TextSkeleton lines={4} className="h-7" />
          </div>
          <div className="mt-16 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"><Skeletons count={3} className="aspect-[3/2]" /></div>
        </div>
      ) : !first ? (
        <Notice title="Nothing published yet">Stories will appear here.</Notice>
      ) : (
        <div key={category} className="animate-rise">
          <ArticleCard article={first} large />
          <div className="mt-16 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((article) => <ArticleCard key={article.id} article={article} />)}
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
