import useCartStore, { sumPrices } from '../../store/cartStore';
import { useFormatPrice } from '../../store/settingsStore';
import BagLines from '../ui/BagLines';
import Button from '../ui/Button';
import Suggestions from './Suggestions';

const BagPanel = () => {
  const lines = useCartStore((state) => state.lines);
  const formatPrice = useFormatPrice();

  if (lines.length === 0) {
    return (
      <div className="overflow-y-auto overscroll-contain p-4">
        <div className="mb-5 flex items-center justify-between gap-4 px-1 pt-1">
          <h2 className="title text-3xl">Your bag is empty</h2>
          <Button to="/shop" variant="accent" className="flex-shrink-0">Shop</Button>
        </div>
        <Suggestions />
      </div>
    );
  }

  return (
    <>
      <h2 className="title px-5 pt-5 text-3xl">Your bag</h2>
      <div className="overflow-y-auto overscroll-contain p-4">
        <BagLines />
      </div>
      <div className="flex flex-shrink-0 items-center justify-between gap-4 border-t border-line p-4 pl-5">
        <p className="leading-tight">
          <span className="block text-sm text-mute">Total, delivery included</span>
          <span className="title text-2xl">{formatPrice(sumPrices(lines))}</span>
        </p>
        <Button to="/checkout" variant="accent">Check out</Button>
      </div>
    </>
  );
};

export default BagPanel;
