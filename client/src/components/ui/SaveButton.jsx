import { Heart } from 'lucide-react';
import useSavedStore from '../../store/savedStore';
import { nudge } from './nudge';

const SaveButton = ({ product, className = '' }) => {
  const isSaved = useSavedStore((state) => state.ids.includes(product.id));
  const toggle = useSavedStore((state) => state.toggle);

  const handleClick = () => {
    if (toggle(product.id)) nudge({ id: 'saved', text: `${product.name} saved`, action: 'See all', to: '/saved' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isSaved}
      aria-label={`Save ${product.name} for later`}
      className={`grid flex-shrink-0 place-items-center rounded-full transition duration-300 ease-spring active:scale-90 ${className}`}
    >
      <Heart key={String(isSaved)} className={`h-5 w-5 ${isSaved ? 'animate-bump fill-current' : ''}`} strokeWidth={2.25} aria-hidden="true" />
    </button>
  );
};

export default SaveButton;
