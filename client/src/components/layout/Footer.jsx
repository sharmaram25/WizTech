import { Link } from 'react-router-dom';
import { useLoad } from '../../hooks/useLoad';
import { listCategories } from '../../services/catalogue';
import { useStoreName } from '../../store/settingsStore';
import { contact } from '../../utils/contact';

const store = [
  { to: '/about', label: 'About us' },
  { to: '/social', label: 'Community' },
  { to: '/blog', label: 'Journal' },
  { to: '/careers', label: 'Careers' }
];

const help = [
  { to: '/help#delivery', label: 'Delivery' },
  { to: '/help#returns', label: 'Returns' },
  { to: '/help#repairs', label: 'Repairs' },
  { to: '/help#contact', label: 'Contact' }
];

const FooterLink = ({ to, children }) => (
  <Link to={to} className="stretch title flex min-h-[2.75rem] items-center text-[clamp(1.05rem,5.2vw,1.25rem)] sm:text-2xl">{children}</Link>
);

const Footer = () => {
  const storeName = useStoreName();
  const { data: categories = [] } = useLoad('categories', listCategories);

  return (
    <footer className="night relative z-10 mt-16 overflow-hidden rounded-t-[2.5rem] pb-[var(--dock-space)] pt-12 sm:mt-24 sm:pt-16">
      <div className="shell">
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
          <div className="col-span-2 grid grid-cols-2 content-start gap-x-4 sm:gap-x-8">
            <FooterLink to="/shop">Everything</FooterLink>
            {categories.map((category) => (
              <FooterLink key={category.id} to={`/shop?category=${category.slug}`}>{category.name}</FooterLink>
            ))}
          </div>
          <div>{store.map(({ to, label }) => <FooterLink key={to} to={to}>{label}</FooterLink>)}</div>
          <div>{help.map(({ to, label }) => <FooterLink key={to} to={to}>{label}</FooterLink>)}</div>
        </nav>
        <div aria-hidden="true" className="mt-12" style={{ containerType: 'inline-size' }}>
          <p className="display whitespace-nowrap text-accent" style={{ fontSize: `min(${148 / storeName.length}cqi, 26cqi)` }}>
            {storeName}
          </p>
        </div>
        <div className="mt-6 grid gap-x-8 gap-y-4 text-sm text-mute sm:grid-cols-[1fr_2fr]">
          <address className="not-italic">
            {contact.address.map((line) => <span key={line} className="block">{line}</span>)}
            <span className="block">{contact.hours}</span>
          </address>
          <p className="max-w-prose">
            {storeName} is an example store. The products, people, posts and jobs are samples, and nothing here can really be bought.{' '}
            <Link to="/declaration" className="font-semibold text-ink underline underline-offset-4">About this demo</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
