import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Share2 } from 'lucide-react';
import { useLoad } from '../../hooks/useLoad';
import { deletePost, getPost } from '../../services/community';
import useAuthStore, { can } from '../../store/authStore';
import { roomStyle } from '../../utils/colour';
import { confirm } from '../../utils/confirm';
import Button from '../ui/Button';
import Byline from '../ui/Byline';
import Dialog from '../ui/Dialog';
import LikeButton from '../ui/LikeButton';
import Notice, { LoadError } from '../ui/Notice';
import Photo from '../ui/Photo';
import Skeleton from '../ui/Skeleton';
import Thread from './Thread';

// `known` is the post as the list already has it, so the dialog opens at once.
const PostDialog = ({ id, known, onClose, onChange }) => {
  const user = useAuthStore((state) => state.user);
  const { data, error, reload } = useLoad(`post:${id}`, () => getPost(id));
  const post = data === undefined ? known : data;

  const handleShare = async () => {
    const url = `${window.location.origin}/social?post=${id}`;
    try {
      if (navigator.share) await navigator.share({ title: post.title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success('Link copied');
      }
    } catch (shareError) {
      if (shareError.name !== 'AbortError') toast.error('The link could not be shared.');
    }
  };

  const handleDelete = async () => {
    if (!(await confirm({ title: 'Delete this post?', text: 'Its comments go too.', action: 'Delete' }))) return;
    try {
      await deletePost(post);
      toast.success('Post deleted');
      onChange();
      onClose();
    } catch (deleteError) {
      toast.error(deleteError.message);
    }
  };

  return (
    <Dialog isOpen onClose={onClose} title={post?.title ?? 'Post'} wide={Boolean(post?.image)}>
      {error && !post ? (
        <LoadError what="This post" onRetry={reload} />
      ) : post === undefined ? (
        <Skeleton className="h-96" />
      ) : !post ? (
        <Notice title="This post is gone">Its author may have deleted it.</Notice>
      ) : (
        <div className={post.image ? 'grid gap-6 md:grid-cols-2 md:gap-8' : ''}>
          {post.image && (
            <Photo src={post.image} alt={post.title} sizes="(min-width: 768px) 30rem, 100vw" priority className="max-h-[60vh] w-full rounded-tile md:sticky md:top-0 md:h-[72vh] md:max-h-none" />
          )}
          <div className="min-w-0">
            <Byline name={post.author} byTeam={post.byTeam} date={post.createdAt} />
            <p className="mt-4 whitespace-pre-line text-lg">{post.caption}</p>
            {post.product && (
              <Link to={`/product/${post.product.slug}`} style={roomStyle(post.product.tone)} className="mt-5 flex items-center gap-4 rounded-tile bg-room p-3 text-ink">
                <Photo src={post.product.image} sizes="64px" className="h-16 w-16 rounded-2xl" />
                <span className="leading-tight">
                  <span className="block text-sm">Made with</span>
                  <span className="stretch title text-xl">{post.product.name}</span>
                </span>
              </Link>
            )}
            <div className="my-4 flex flex-wrap items-center gap-2 border-b border-line pb-4">
              <LikeButton post={post} />
              <Button variant="quiet" size="sm" onClick={handleShare}><Share2 className="h-4 w-4" aria-hidden="true" /> Share</Button>
              {(post.userId === user?.id || can(user, 'content.manage')) && (
                <Button variant="danger" size="sm" onClick={handleDelete}>Delete</Button>
              )}
            </div>
            <Thread post={post} onChange={onChange} />
          </div>
        </div>
      )}
    </Dialog>
  );
};

export default PostDialog;
