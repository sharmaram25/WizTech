import { useFormatPrice } from '../../store/settingsStore';

const Price = ({ product, className = '' }) => {
  const format = useFormatPrice();

  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-2 ${className}`}>
      <span className="font-semibold">{format(product.price)}</span>
      {product.priceBefore && (
        <>
          <span className="sr-only">, before the sale</span>
          <s className="text-mute">{format(product.priceBefore)}</s>
        </>
      )}
    </span>
  );
};

export default Price;
