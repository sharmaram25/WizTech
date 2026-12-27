import { Link } from 'react-router-dom';
import useCartStore, { MAX_PER_ITEM } from '../../store/cartStore';
import { useFormatPrice } from '../../store/settingsStore';
import { roomStyle } from '../../utils/colour';
import { rememberPhoto } from '../../utils/motion';
import { nudge } from './nudge';
import Photo from './Photo';
import Quantity from './Quantity';

const BagLines = () => {
  const lines = useCartStore((state) => state.lines);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const formatPrice = useFormatPrice();

  const handleChange = (line, quantity, index) => {
    setQuantity(line, quantity);
    if (quantity > 0) return;
    nudge({ id: 'removed', text: `${line.name} removed`, action: 'Undo', onAct: () => setQuantity(line, 1, index) });
  };

  return (
    <ul className="space-y-2">
      {lines.map((line, index) => (
        <li key={line.id} onClick={rememberPhoto} className="flex items-center gap-3">
          <Link to={`/product/${line.slug}`} style={roomStyle(line.tone)} className="flex-shrink-0 overflow-hidden rounded-[1.25rem] bg-room" tabIndex={-1} aria-hidden="true">
            <Photo src={line.image} slug={line.slug} sizes="80px" className="h-20 w-20" />
          </Link>
          <div className="min-w-0 flex-1">
            <Link to={`/product/${line.slug}`} className="line-clamp-2 font-semibold leading-tight hover:underline">{line.name}</Link>
            <div className="mt-0.5 flex flex-wrap items-center justify-between gap-x-3">
              <p className="text-sm text-mute">{formatPrice(line.price * line.quantity)}</p>
              <Quantity
                name={line.name}
                value={line.quantity}
                min={0}
                max={Math.min(line.stock, MAX_PER_ITEM)}
                onChange={(quantity) => handleChange(line, quantity, index)}
              />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default BagLines;
