import { Minus, Plus, Trash2 } from 'lucide-react';

const button = 'grid h-11 w-11 place-items-center rounded-full transition active:scale-90 disabled:opacity-35';

// With min={0}, the last one can be taken away too, and the button shows it.
const Quantity = ({ value, min = 1, max, onChange, name }) => {
  const isRemove = value === 1 && min === 0;
  const Less = isRemove ? Trash2 : Minus;

  return (
    <div className="inline-flex items-center rounded-full bg-wash" role="group" aria-label={`Quantity of ${name}`}>
      <button type="button" className={button} disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={isRemove ? `Remove ${name}` : 'One fewer'}>
        <Less className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
      </button>
      <span className="min-w-[1.5rem] text-center font-semibold" aria-live="polite">{value}</span>
      <button type="button" className={button} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label="One more">
        <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
      </button>
    </div>
  );
};

export default Quantity;
