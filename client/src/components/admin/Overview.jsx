import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLoad } from '../../hooks/useLoad';
import { loadFigures } from '../../services/figures';
import { LOCALE } from '../../utils/india';
import { LoadError } from '../ui/Notice';
import Skeleton from '../ui/Skeleton';
import AdminHead from './AdminHead';
import DailyChart from './DailyChart';

const periods = [
  { days: 7, label: '7 days' },
  { days: 30, label: '30 days' },
  { days: 90, label: '90 days' }
];

const pageNames = { '/': 'Home', '/shop': 'Shop', '/social': 'Community', '/blog': 'Journal', '/careers': 'Careers', '/about': 'About', '/help': 'Help', '/saved': 'Saved things', '/checkout': 'Checkout', '/login': 'Sign in', '/register': 'Sign up', '/profile': 'Profile', '/declaration': 'About this demo' };

const number = new Intl.NumberFormat(LOCALE);

const Tile = ({ label, value, note }) => (
  <div className="border-t-[3px] border-ink pt-3">
    <dt className="text-mute">{label}</dt>
    <dd className="title mt-1 text-5xl">{number.format(value)}</dd>
    {note && <dd className="mt-1 text-sm text-mute">{note}</dd>}
  </div>
);

const Ranking = ({ title, rows }) => {
  const most = Math.max(...rows.map((row) => row.views), 1);

  return (
    <section>
      <h3 className="title mb-4 text-2xl">{title}</h3>
      {rows.length === 0 ? (
        <p className="text-mute">No visits in this period.</p>
      ) : (
        <ol className="space-y-3">
          {rows.map(({ name, to, views }) => (
            <li key={to}>
              <Link to={to} className="group block">
                <span className="flex justify-between gap-4">
                  <span className="truncate font-semibold group-hover:underline">{name}</span>
                  <span>{number.format(views)}</span>
                </span>
                <span className="mt-1.5 block h-2 rounded-r bg-ink transition-colors group-hover:bg-accent" style={{ width: `${(views / most) * 100}%` }} />
              </Link>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
};

const Overview = () => {
  const [days, setDays] = useState(30);
  const { data: figures, error, loading, reload } = useLoad(`admin:figures:${days}`, () => loadFigures(days));

  return (
    <section>
      <AdminHead title="Overview" hint="What is happening in the store. Sample visits are included until you clear them.">
        <div className="flex gap-1 rounded-full bg-wash p-1" role="group" aria-label="Period">
          {periods.map((period) => (
            <button
              key={period.days}
              type="button"
              aria-pressed={days === period.days}
              onClick={() => setDays(period.days)}
              className={`min-h-[2.75rem] rounded-full px-4 font-semibold transition ${days === period.days ? 'bg-ink text-room' : ''}`}
            >
              {period.label}
            </button>
          ))}
        </div>
      </AdminHead>

      {error && !figures ? (
        <LoadError what="Figures" onRetry={reload} />
      ) : !figures ? (
        <Skeleton className="h-96" />
      ) : (
        <div className={`space-y-14 transition-opacity ${loading ? 'opacity-60' : ''}`}>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            <Tile label="Page views" value={figures.views} note={`${number.format(figures.signed_in_visitors)} signed-in visitors`} />
            <Tile label="New accounts" value={figures.new_accounts} note={`${number.format(figures.accounts)} in total`} />
            <Tile label="Community posts" value={figures.community_posts} note={`${number.format(figures.applications)} job applications`} />
            <Tile label="Products on sale" value={figures.products} note={figures.sold_out === 0 ? 'None sold out' : `${figures.sold_out} sold out`} />
          </dl>
          <DailyChart days={days} views={figures.views_by_day} />
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
            <Ranking title="Most viewed products" rows={figures.top_products.map((row) => ({ ...row, to: `/product/${row.slug}` }))} />
            <Ranking title="Most viewed pages" rows={figures.top_pages.map((row) => ({ name: pageNames[row.path] ?? row.path, to: row.path, views: row.views }))} />
          </div>
        </div>
      )}
    </section>
  );
};

export default Overview;
