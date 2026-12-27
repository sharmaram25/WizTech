import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { roomStyle } from '../../utils/colour';
import Byline from './Byline';
import LikeButton from './LikeButton';
import Photo from './Photo';

// A post takes the colour of the product it is about.
const PostCard = ({ post, className = '' }) => (
  <article style={roomStyle(post.product?.tone)} className={`relative overflow-hidden rounded-tile bg-room text-ink ${className}`}>
    {post.image && (
      <Photo src={post.image} sizes="(min-width: 1280px) 30vw, (min-width: 640px) 50vw, 100vw" className="fade-down aspect-[4/3.4] w-full" />
    )}
    <div className={`p-5 sm:p-6 ${post.image ? '-mt-6 relative' : ''}`}>
      <h3 className={`title ${post.image ? 'text-2xl' : 'text-3xl sm:text-4xl'}`}>
        <Link
          to={`/social?post=${post.id}`}
          state={{ stay: true }}
          className="stretch block after:absolute after:inset-0 after:rounded-tile focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:-outline-offset-4"
        >
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-4">{post.caption}</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <Byline name={post.author} byTeam={post.byTeam} date={post.createdAt} />
        <div className="relative z-10 -ml-2 flex flex-shrink-0 items-center gap-1">
          <LikeButton post={post} />
          <Link to={`/social?post=${post.id}`} state={{ stay: true }} aria-label={`${post.comments} comments`} className="flex h-11 items-center gap-1.5 rounded-full px-2 font-semibold">
            <MessageCircle className="h-5 w-5" aria-hidden="true" /> {post.comments}
          </Link>
        </div>
      </div>
    </div>
  </article>
);

export default PostCard;
