import { Check } from 'lucide-react';

const look = 'col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5 transition duration-200 ease-spring';

// Swaps a button's words for "Added". Both take up the same space, so the button never
// changes size.
const AddLabel = ({ isAdded, children }) => (
  <span className="grid">
    <span aria-hidden={isAdded} className={`${look} ${isAdded ? '-translate-y-2 opacity-0' : ''}`}>{children}</span>
    <span aria-hidden={!isAdded} className={`${look} ${isAdded ? '' : 'translate-y-2 opacity-0'}`}>
      <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" /> Added
    </span>
  </span>
);

export default AddLabel;
