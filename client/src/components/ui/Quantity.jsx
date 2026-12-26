import { Minus, Plus } from 'lucide-react';

const button = 'grid h-11 w-11 place-items-center rounded-full transition active:scale-90 disabled:opacity-35';

const Quantity = ({ value, min = 1, max, onChange, name }) => (
  <div className="inline-flex items-center rounded-full bg-wash" role="group" aria-label={`Quantity of ${name}`}>
    <button type="button" className={button} disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={value === 1 && min === 0 ? `Remove ${name}` : 'One fewer'}>
      <Minus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
    </button>
    <span className="min-w-[1.5rem] text-center font-semibold" aria-live="polite">{value}</span>
    <button type="button" className={button} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label="One more">
      <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
    </button>
  </div>
);

export default Quantity;
