import { Link, NavLink } from 'react-router-dom';
import Brand from '../ui/Brand';

const links = [
  { to: '/social', label: 'Community' },
  { to: '/blog', label: 'Journal' },
  { to: '/careers', label: 'Careers', className: 'hidden sm:flex' }
];

// Scrolls away with the page. Everything needed while shopping is in the dock.
const TopBar = () => (
  <header className="shell relative z-20 flex h-16 items-center justify-between gap-4 sm:h-20">
    <Link to="/" className="flex min-h-[2.75rem] min-w-0 items-center" aria-label="Home">
      <Brand />
    </Link>
    <nav aria-label="More" className="flex flex-shrink-0 gap-4 sm:gap-8">
      {links.map(({ to, label, className = 'flex' }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `${className} min-h-[2.75rem] items-center font-semibold underline-offset-8 decoration-[3px] hover:underline ${isActive ? 'underline' : ''}`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  </header>
);

export default TopBar;
