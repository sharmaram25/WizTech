import { Star } from 'lucide-react';

const Rating = ({ value, count, className = '' }) => (
  <span className={`inline-flex items-center gap-1.5 ${className}`}>
    <Star className="h-[1em] w-[1em] fill-current" aria-hidden="true" />
    <span>
      <span className="sr-only">Rated </span>
      <span className="font-semibold">{Number(value).toFixed(count === undefined ? 0 : 1)}</span>
      <span className="sr-only"> out of 5</span>
      {count !== undefined && <span className="text-mute"> ({count})</span>}
    </span>
  </span>
);

export default Rating;
