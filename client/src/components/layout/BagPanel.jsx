import useCartStore, { sumPrices } from '../../store/cartStore';
import useDockStore from '../../store/dockStore';
import { useFormatPrice } from '../../store/settingsStore';
import BagLines from '../ui/BagLines';
import Button from '../ui/Button';

const BagPanel = () => {
  const lines = useCartStore((state) => state.lines);
  const close = useDockStore((state) => state.close);
  const formatPrice = useFormatPrice();

  if (lines.length === 0) {
    return (
      <div className="p-6 pb-4">
        <p className="title text-3xl">Your bag is empty</p>
        <p className="mb-6 mt-2 text-mute">Tap the plus on anything you like and it lands here.</p>
        <Button to="/shop" onClick={close} variant="accent">Go to the shop</Button>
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
        <Button to="/checkout" onClick={close} variant="accent">Check out</Button>
      </div>
    </>
  );
};

export default BagPanel;
