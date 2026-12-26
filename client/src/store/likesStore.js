import { create } from 'zustand';
import toast from 'react-hot-toast';
import { listMyLikes, setLike } from '../services/community';

// Which posts this member likes. `changes` holds what they tapped since a post was loaded,
// so its count is right wherever it is shown.
const useLikesStore = create((set, get) => ({
  userId: null,
  liked: new Set(),
  changes: {},

  load: async (userId) => {
    if (get().userId === userId) return;
    set({ userId, liked: new Set(), changes: {} });
    if (!userId) return;
    try {
      const liked = await listMyLikes();
      if (get().userId === userId) set({ liked });
    } catch (error) {
      console.error('Could not load likes:', error.message);
    }
  },

  toggle: async (post) => {
    const { liked, changes, userId } = get();
    const isLiked = !liked.has(post.id);
    const apply = (value, change) => {
      const next = new Set(get().liked);
      if (value) next.add(post.id);
      else next.delete(post.id);
      set({ liked: next, changes: { ...get().changes, [post.id]: change } });
    };

    const before = changes[post.id] ?? 0;
    apply(isLiked, before + (isLiked ? 1 : -1));
    try {
      await setLike(post.id, userId, isLiked);
    } catch (error) {
      apply(!isLiked, before);
      toast.error('That did not save. Please try again.');
      console.error('Could not save the like:', error.message);
    }
  }
}));

export default useLikesStore;
