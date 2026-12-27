import { Link, NavLink } from 'react-router-dom';
import Brand from '../ui/Brand';

const links = [
  { to: '/social', label: 'Community' },
  { to: '/blog', label: 'Journal' },
  { to: '/about', label: 'About' },
  { to: '/careers', label: 'Careers' }
];

// Scrolls away with the page. Everything needed while shopping is in the dock. The store's
// name comes first: links that do not fit beside it move to a second line, out of
// sight. They are all in the footer too.
const TopBar = () => (
  <header className="shell relative z-20 flex h-16 items-center justify-between gap-4 sm:h-20">
    <Link to="/" className="flex min-h-[2.75rem] max-w-[65%] flex-shrink-0 items-center" aria-label="Home">
      <Brand />
    </Link>
    <nav aria-label="More" className="flex max-h-[2.75rem] min-w-0 flex-1 flex-wrap justify-end gap-x-4 overflow-hidden sm:gap-x-8">
      {links.map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex min-h-[2.75rem] items-center font-semibold underline-offset-8 decoration-[3px] hover:underline ${isActive ? 'underline' : ''}`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  </header>
);

export default TopBar;
