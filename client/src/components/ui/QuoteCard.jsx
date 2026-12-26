import { Link } from 'react-router-dom';
import { roomStyle } from '../../utils/colour';
import { rememberPhoto } from '../../utils/motion';
import Photo from './Photo';

// A review, in the colour of the product it praises.
const QuoteCard = ({ review }) => {
  const { name, slug, tone, images } = review.products;

  return (
    <figure onClick={rememberPhoto} style={roomStyle(tone)} className="relative flex h-full flex-col justify-between gap-8 rounded-tile bg-room p-6 text-ink sm:p-8">
      <blockquote className="title text-2xl leading-[1.15] sm:text-3xl">{review.comment}</blockquote>
      <figcaption className="flex items-center gap-3">
        <Photo src={images[0]} slug={slug} sizes="56px" className="h-14 w-14 rounded-2xl" />
        <span className="leading-tight">
          <span className="block font-semibold">{review.author_name}</span>
          <span className="text-sm">
            on the <Link to={`/product/${slug}`} className="underline underline-offset-2 after:absolute after:inset-0 after:rounded-tile">{name}</Link>
          </span>
        </span>
      </figcaption>
    </figure>
  );
};

export default QuoteCard;
