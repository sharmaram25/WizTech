import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { Heart } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useLikesStore from '../../store/likesStore';

const LikeButton = ({ post }) => {
  const userId = useAuthStore((state) => state.user?.id ?? null);
  const load = useLikesStore((state) => state.load);
  const toggle = useLikesStore((state) => state.toggle);
  const isLiked = useLikesStore((state) => state.liked.has(post.id));
  const change = useLikesStore((state) => state.changes[post.id] ?? 0);

  useEffect(() => {
    load(userId);
  }, [load, userId]);

  return (
    <button
      type="button"
      aria-pressed={isLiked}
      aria-label={`Like ${post.title}`}
      onClick={() => (userId ? toggle(post) : toast('Sign in to like posts'))}
      className="flex h-11 items-center gap-1.5 rounded-full px-2 font-semibold"
    >
      <Heart key={String(isLiked)} className={`h-5 w-5 ${isLiked ? 'animate-bump fill-current' : ''}`} aria-hidden="true" />
      {post.likes + change}
    </button>
  );
};

export default LikeButton;
