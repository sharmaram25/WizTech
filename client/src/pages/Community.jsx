import { useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Composer from '../components/community/Composer';
import PostDialog from '../components/community/PostDialog';
import Button from '../components/ui/Button';
import Dialog from '../components/ui/Dialog';
import Notice, { LoadError } from '../components/ui/Notice';
import PostCard from '../components/ui/PostCard';
import { Skeletons } from '../components/ui/Skeleton';
import { useLoad } from '../hooks/useLoad';
import { useTitle } from '../hooks/useTitle';
import useAuthStore from '../store/authStore';
import { forget } from '../utils/cache';
import { POSTS_AT_A_TIME, postsRequest } from '../utils/requests';

const Community = () => {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const user = useAuthStore((state) => state.user);
  const [limit, setLimit] = useState(POSTS_AT_A_TIME);
  const [isWriting, setIsWriting] = useState(false);
  const { data: posts, error, loading, reload } = useLoad(...postsRequest(limit));
  const openId = params.get('post');
  const cameFromList = useRef(false);
  if (!openId) cameFromList.current = true;

  useTitle('Community');

  // Posts are shown on the home page and on product pages too.
  const refresh = () => {
    forget('posts:');
    forget('home:posts');
    forget('post:');
    reload();
  };

  // Goes back when the post was opened from here, so that Back is never a step with no effect.
  const closePost = () => (state?.stay && cameFromList.current ? navigate(-1) : setParams({}, { replace: true }));

  return (
    <div className="shell pt-4">
      <h1 className="display max-w-[12ch] text-[clamp(3rem,11vw,10rem)]">Out in the world</h1>
      <div className="mb-10 mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-[32rem] text-lg text-mute">What people make, fix and find with the things we sell.</p>
        <Button size="lg" variant="accent" onClick={() => (user ? setIsWriting(true) : navigate('/login', { state: { from: '/social' } }))}>
          {user ? 'Post something' : 'Sign in to post'}
        </Button>
      </div>

      {error && !posts ? (
        <LoadError what="Posts" onRetry={reload} />
      ) : !posts ? (
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3"><Skeletons count={6} className="h-96" /></div>
      ) : posts.length === 0 ? (
        <Notice title="Quiet in here">Nobody has posted yet. You could be first.</Notice>
      ) : (
        <>
          <div className="gap-2 sm:columns-2 xl:columns-3">
            {posts.map((post) => <PostCard key={post.id} post={post} className="mb-2 break-inside-avoid" />)}
          </div>
          {posts.length === limit && (
            <div className="mt-8 text-center">
              <Button size="lg" disabled={loading} onClick={() => setLimit(limit + POSTS_AT_A_TIME)}>Show more</Button>
            </div>
          )}
        </>
      )}

      {openId && (
        <PostDialog
          key={openId}
          id={openId}
          known={posts?.find((post) => post.id === openId)}
          onClose={closePost}
          onChange={refresh}
        />
      )}
      <Dialog isOpen={isWriting} onClose={() => setIsWriting(false)} title="Post something">
        <Composer
          onPosted={() => {
            setIsWriting(false);
            refresh();
          }}
        />
      </Dialog>
    </div>
  );
};

export default Community;
