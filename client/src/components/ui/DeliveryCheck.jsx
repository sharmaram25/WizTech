import { useState } from 'react';
import { Truck } from 'lucide-react';
import usePinStore from '../../store/pinStore';
import { arrivalAt, arrivalDay, stateOf } from '../../utils/india';

const DeliveryCheck = ({ className = '' }) => {
  const { pin, setPin } = usePinStore();
  const [text, setText] = useState(pin);
  const date = arrivalAt(text);

  const handleChange = (event) => {
    const next = event.target.value.replace(/\D/g, '').slice(0, 6);
    setText(next);
    if (arrivalAt(next)) setPin(next);
  };

  return (
    <div className={`flex max-w-md items-center gap-3 rounded-[1.25rem] bg-wash p-1.5 pl-4 ${className}`}>
      <Truck className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
      <p className="min-w-0 flex-1 text-sm leading-tight" role="status">
        {date ? (
          <>Free delivery to {stateOf(text) ?? 'you'} by <strong className="font-semibold">{arrivalDay(date)}</strong></>
        ) : text.length === 6 ? (
          'That is not a PIN code we know'
        ) : (
          'When would it arrive?'
        )}
      </p>
      <input
        inputMode="numeric"
        autoComplete="postal-code"
        aria-label="Your PIN code"
        placeholder="PIN code"
        value={text}
        onChange={handleChange}
        className="field !w-[6.75rem] flex-shrink-0 !rounded-2xl !px-3 text-center font-semibold"
      />
    </div>
  );
};

export default DeliveryCheck;
