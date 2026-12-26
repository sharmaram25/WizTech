import { Link } from 'react-router-dom';
import { useLoad } from '../../hooks/useLoad';
import { listCategories } from '../../services/catalogue';
import { useStoreName } from '../../store/settingsStore';

const more = [
  { to: '/social', label: 'Community' },
  { to: '/blog', label: 'Journal' },
  { to: '/careers', label: 'Careers' },
  { to: '/declaration', label: 'About this demo' }
];

const FooterLink = ({ to, children }) => (
  <Link to={to} className="stretch title flex min-h-[2.75rem] items-center text-xl sm:text-2xl">{children}</Link>
);

const Footer = () => {
  const storeName = useStoreName();
  const { data: categories = [] } = useLoad('categories', listCategories);

  return (
    <footer className="night relative z-10 mt-16 overflow-hidden rounded-t-[2.5rem] pb-[var(--dock-space)] pt-12 sm:mt-24 sm:pt-16">
      <div className="shell">
        <nav aria-label="Footer" className="grid gap-x-8 gap-y-10 sm:grid-cols-[2fr_1fr]">
          <div className="grid grid-cols-2 gap-x-8 lg:grid-cols-3">
            <FooterLink to="/shop">Everything</FooterLink>
            {categories.map((category) => (
              <FooterLink key={category.id} to={`/shop?category=${category.slug}`}>{category.name}</FooterLink>
            ))}
          </div>
          <div>
            {more.map(({ to, label }) => <FooterLink key={to} to={to}>{label}</FooterLink>)}
          </div>
        </nav>
        <p
          aria-hidden="true"
          className="display mt-12 whitespace-nowrap text-accent"
          style={{ fontSize: `min(${142 / storeName.length}vw, ${2050 / storeName.length}px, 24vw)` }}
        >
          {storeName}
        </p>
        <p className="mt-4 max-w-prose text-sm text-mute">
          {storeName} is an example store. The products, people, posts and jobs are samples, and nothing here can really be bought.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
