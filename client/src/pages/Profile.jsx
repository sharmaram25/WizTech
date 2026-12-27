import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import Field from '../components/ui/Field';
import PostCard from '../components/ui/PostCard';
import QuoteCard from '../components/ui/QuoteCard';
import { Skeletons } from '../components/ui/Skeleton';
import { useLoad } from '../hooks/useLoad';
import { useTitle } from '../hooks/useTitle';
import { listReviewsBy } from '../services/catalogue';
import { listPostsBy } from '../services/community';
import useAuthStore from '../store/authStore';

const Profile = () => {
  const { user, updateProfile } = useAuthStore();
  const [form, setForm] = useState({ name: user.name, location: user.location, website: user.website, bio: user.bio });
  const [saving, setSaving] = useState(false);
  const { data: posts, error: postsError } = useLoad(`posts:by:${user.id}`, () => listPostsBy(user.id));
  const { data: reviews, error: reviewsError } = useLoad(`reviews:by:${user.id}`, () => listReviewsBy(user.id));

  useTitle('Your profile');

  const field = (name) => ({ value: form[name], onChange: (event) => setForm({ ...form, [name]: event.target.value }) });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    const result = await updateProfile(form);
    setSaving(false);
    if (result.success) toast.success('Profile saved');
    else toast.error(result.message);
  };

  return (
    <div className="shell space-y-20 pt-6">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <div>
          <Avatar name={user.name} className="h-24 w-24 text-3xl" />
          <h1 className="display mt-6 text-[clamp(3rem,8vw,7rem)]">{user.name}</h1>
          <p className="mt-4 text-lg text-mute">{user.email}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 rounded-[2rem] bg-wash p-6 sm:p-8">
          <Field label="Name" required maxLength={100} autoComplete="name" hint="Shown on your reviews, posts and comments." {...field('name')} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Where you live" maxLength={100} {...field('location')} />
            <Field label="Website" maxLength={200} inputMode="url" {...field('website')} />
          </div>
          <Field label="About you" as="textarea" rows={3} maxLength={500} {...field('bio')} />
          <Button type="submit" size="lg" disabled={saving}>{saving ? 'Saving...' : 'Save'}</Button>
        </form>
      </div>

      <section>
        <h2 className="display mb-8 text-[clamp(2.25rem,6vw,5rem)]">Your posts</h2>
        {!posts && !postsError ? (
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3"><Skeletons count={3} className="h-72" /></div>
        ) : posts?.length > 0 ? (
          <div className="gap-2 sm:columns-2 xl:columns-3">
            {posts.map((post) => <PostCard key={post.id} post={post} className="mb-2 break-inside-avoid" />)}
          </div>
        ) : (
          <p className="text-lg text-mute">None yet. <Link to="/social" className="font-semibold text-ink underline underline-offset-4">Visit the community</Link></p>
        )}
      </section>

      <section>
        <h2 className="display mb-8 text-[clamp(2.25rem,6vw,5rem)]">Your reviews</h2>
        {!reviews && !reviewsError ? (
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3"><Skeletons count={3} className="h-52" /></div>
        ) : reviews?.length > 0 ? (
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {reviews.map((review) => <QuoteCard key={review.id} review={review} />)}
          </div>
        ) : (
          <p className="text-lg text-mute">None yet. You can review anything on its product page.</p>
        )}
      </section>
    </div>
  );
};

export default Profile;
