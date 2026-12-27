import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Star } from 'lucide-react';
import { useLoad } from '../../hooks/useLoad';
import { addReview, deleteReview, listReviews } from '../../services/catalogue';
import useAuthStore, { can } from '../../store/authStore';
import { forget } from '../../utils/cache';
import { confirm } from '../../utils/confirm';
import Button from './Button';
import Byline from './Byline';
import Field from './Field';
import { LoadError } from './Notice';
import Rating from './Rating';
import { TextSkeleton } from './Skeleton';

const ReviewForm = ({ productId, onSaved }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await addReview(productId, { rating, comment: comment.trim() });
      toast.success('Thank you for your review');
      onSaved();
    } catch (error) {
      toast.error(error.message);
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-tile bg-wash p-6">
      <fieldset>
        <legend className="mb-1 font-semibold">Your rating</legend>
        <div className="flex">
          {[1, 2, 3, 4, 5].map((value) => (
            <label key={value} className="grid h-11 w-11 cursor-pointer place-items-center rounded-full has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px]">
              <input
                type="radio"
                name="rating"
                value={value}
                required
                checked={rating === value}
                onChange={() => setRating(value)}
                className="sr-only"
                aria-label={value === 1 ? '1 star' : `${value} stars`}
              />
              <Star className={`h-7 w-7 transition-transform duration-300 ease-spring ${value <= rating ? 'scale-110 fill-current' : ''}`} aria-hidden="true" />
            </label>
          ))}
        </div>
      </fieldset>
      <Field as="textarea" label="What should others know?" rows={3} maxLength={2000} value={comment} onChange={(event) => setComment(event.target.value)} />
      <Button type="submit" disabled={saving}>{saving ? 'Posting...' : 'Post review'}</Button>
    </form>
  );
};

const ProductReviews = ({ product }) => {
  const user = useAuthStore((state) => state.user);
  const { pathname } = useLocation();
  const { data: reviews, error, reload } = useLoad(`reviews:${product.id}`, () => listReviews(product.id));
  const hasReviewed = reviews?.some((review) => review.user_id === user?.id);

  // Ratings are shown on cards and lists too.
  const refresh = () => {
    forget();
    reload();
  };

  const handleDelete = async (review) => {
    if (!(await confirm({ title: 'Delete this review?', text: 'It cannot be brought back.', action: 'Delete' }))) return;
    try {
      await deleteReview(review.id);
      toast.success('Review deleted');
      refresh();
    } catch (deleteError) {
      toast.error(deleteError.message);
    }
  };

  return (
    <section id="reviews">
      <h2 className="display mb-8 text-[clamp(2.25rem,6vw,5rem)]">What people say</h2>
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[1fr_24rem] lg:items-start">
        {error ? (
          <LoadError what="Reviews" onRetry={reload} />
        ) : !reviews ? (
          <TextSkeleton lines={5} className="h-7" />
        ) : reviews.length === 0 ? (
          <p className="title text-2xl text-mute sm:text-3xl">No reviews yet. Yours would be the first.</p>
        ) : (
          <ul className="space-y-10">
            {reviews.map((review) => (
              <li key={review.id}>
                <Rating value={review.rating} />
                {review.comment && <p className="title mt-2 max-w-[30ch] text-2xl leading-[1.15] sm:text-3xl">{review.comment}</p>}
                <div className="mt-4 flex items-center gap-4">
                  <Byline name={review.author_name} date={review.created_at} small />
                  {(review.user_id === user?.id || can(user, 'catalogue.manage')) && (
                    <Button variant="quiet" size="sm" onClick={() => handleDelete(review)}>Delete</Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
        {!user ? (
          <p className="rounded-tile bg-wash p-6">
            Own one? <Link to="/login" state={{ from: pathname }} className="font-semibold underline underline-offset-4">Sign in to review it</Link>
          </p>
        ) : (
          reviews && !hasReviewed && <ReviewForm key={reviews.length} productId={product.id} onSaved={refresh} />
        )}
      </div>
    </section>
  );
};

export default ProductReviews;
