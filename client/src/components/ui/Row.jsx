import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const SectionHead = ({ title, to, link }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 sm:mb-8">
    <h2 className="display text-[clamp(2.25rem,6vw,5rem)]">{title}</h2>
    {to && (
      <Link to={to} className="group flex min-h-[2.75rem] items-center gap-2 font-semibold">
        {link}
        <ArrowRight className="h-5 w-5 transition-transform duration-300 ease-spring group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    )}
  </div>
);

// A row that scrolls sideways, bleeding off the edge of the screen.
const Row = ({ label, children }) => (
  <ul
    aria-label={label}
    className="no-bar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto px-4 sm:-mx-8 sm:scroll-px-8 sm:px-8"
  >
    {children}
  </ul>
);

export default Row;
