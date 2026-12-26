import { Link } from 'react-router-dom';
import { roomStyle } from '../../utils/colour';
import { preloadPage } from '../../utils/pages';
import Photo from '../ui/Photo';

const Doors = ({ categories }) => (
  <ul className="doors grid grid-cols-2 gap-2 lg:flex lg:h-[34rem]">
    {categories.map((category) => (
      <li key={category.id} style={roomStyle(category.tone)} className="relative aspect-[4/3] min-w-0 overflow-hidden rounded-tile bg-room text-ink lg:aspect-auto">
        <Photo
          src={category.image_url}
          sizes="(min-width: 1024px) 40rem, 50vw"
          className="fade-down absolute left-1/2 top-0 h-[92%] w-full max-w-none -translate-x-1/2 lg:w-[40rem]"
        />
        <Link
          to={`/shop?category=${category.slug}`}
          onPointerEnter={() => preloadPage('/shop')}
          className="title absolute inset-0 flex items-end p-4 text-xl after:absolute after:inset-0 focus-visible:-outline-offset-4 sm:text-3xl lg:p-6"
        >
          <span className="whitespace-nowrap lg:rotate-180 lg:[writing-mode:vertical-rl]">{category.name}</span>
        </Link>
      </li>
    ))}
  </ul>
);

export default Doors;
