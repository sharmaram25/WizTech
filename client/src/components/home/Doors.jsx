import { Link } from 'react-router-dom';
import { roomStyle } from '../../utils/colour';
import Photo from '../ui/Photo';

const MOST_IN_A_ROW = 10;

// One row of doors on a wide screen, or more when there are too many to read. Two to a row
// on a phone.
const Doors = ({ categories }) => {
  const rows = Math.ceil(categories.length / MOST_IN_A_ROW);
  const each = Math.ceil(categories.length / rows);

  return (
    <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-col">
      {Array.from({ length: rows }, (_, row) => (
        <ul key={row} role="list" className={`doors contents lg:flex lg:gap-2 ${rows > 1 ? 'lg:h-[25rem]' : 'lg:h-[34rem]'}`}>
          {categories.slice(row * each, (row + 1) * each).map((category) => (
            <li key={category.id} style={roomStyle(category.tone)} className="relative aspect-[4/3] min-w-0 overflow-hidden rounded-tile bg-room text-ink lg:aspect-auto">
              <Photo
                src={category.image_url}
                sizes="(min-width: 1024px) 40rem, 50vw"
                className="fade-down absolute left-1/2 top-0 h-[92%] w-full max-w-none -translate-x-1/2 lg:w-[40rem]"
              />
              <Link
                to={`/shop?category=${category.slug}`}
                className="title absolute inset-0 flex items-end p-4 text-[clamp(1rem,5vw,1.25rem)] after:absolute after:inset-0 focus-visible:-outline-offset-4 sm:text-3xl lg:p-6"
              >
                <span className="whitespace-nowrap lg:rotate-180 lg:[writing-mode:vertical-rl]">{category.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
};

export default Doors;
