import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useLoad } from '../../hooks/useLoad';
import { deletePost, listAllPosts, setPostVisible } from '../../services/community';
import { forget } from '../../utils/cache';
import { confirm } from '../../utils/confirm';
import { timeAgo } from '../../utils/time';
import Button from '../ui/Button';
import { LoadError } from '../ui/Notice';
import Photo from '../ui/Photo';
import { Skeletons } from '../ui/Skeleton';
import AdminHead from './AdminHead';

const Community = () => {
  const { data: posts, error, reload } = useLoad('admin:posts', listAllPosts);

  const act = async (work, message) => {
    try {
      await work();
      toast.success(message);
      forget();
      reload();
    } catch (actionError) {
      toast.error(actionError.message);
    }
  };

  const handleDelete = async (post) => {
    if (await confirm({ title: 'Delete this post?', text: `“${post.title}” and its comments go for good.`, action: 'Delete' })) act(() => deletePost(post), 'Post deleted');
  };

  return (
    <section>
      <AdminHead title="Community" hint="Hide a post to take it down for everyone but its author. Comments are moderated on the post itself." />
      {error && !posts ? (
        <LoadError what="Posts" onRetry={reload} />
      ) : !posts ? (
        <div className="space-y-2"><Skeletons count={5} className="h-20" /></div>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {posts.map((post) => (
            <li key={post.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
              <Photo src={post.image} sizes="56px" className={`h-14 w-14 flex-shrink-0 rounded-2xl ${post.isVisible ? '' : 'opacity-40'}`} />
              <div className="min-w-[10rem] flex-1">
                <Link to={`/social?post=${post.id}`} className="font-semibold hover:underline">{post.title}</Link>
                <p className="text-sm text-mute">{post.author}, {timeAgo(post.createdAt)}, {post.likes} likes, {post.comments} comments</p>
              </div>
              {!post.isVisible && <p className="text-sm font-semibold">Hidden</p>}
              <div className="flex gap-1">
                <Button variant="quiet" size="sm" aria-label={`${post.isVisible ? 'Hide' : 'Show'} ${post.title}`} onClick={() => act(() => setPostVisible(post.id, !post.isVisible), post.isVisible ? 'Post hidden' : 'Post is back')}>
                  {post.isVisible ? 'Hide' : 'Show'}
                </Button>
                <Button variant="danger" size="sm" aria-label={`Delete ${post.title}`} onClick={() => handleDelete(post)}>Delete</Button>
              </div>
            </li>
          ))}
          {posts.length === 0 && <li className="py-6 text-mute">Nobody has posted yet.</li>}
        </ul>
      )}
    </section>
  );
};

export default Community;
