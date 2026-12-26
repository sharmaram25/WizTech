import { useState } from 'react';
import { LOCALE, TIME_ZONE } from '../../utils/india';

const DAY = 86_400_000;

// Today in India, as 2026-12-26.
const todayKey = () => new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format();

const dayName = (key) =>
  new Date(`${key}T00:00:00Z`).toLocaleDateString(LOCALE, { day: 'numeric', month: 'short', timeZone: 'UTC' });

// A round number at or above the highest day, that also halves nicely.
const ceiling = (value) => {
  const size = 10 ** Math.floor(Math.log10(Math.max(value, 1)));
  return Math.max([1, 2, 4, 6, 8, 10].find((step) => step * size >= value) * size, 2);
};

const DailyChart = ({ days, views }) => {
  const [active, setActive] = useState(null);
  const today = Date.parse(todayKey());
  const columns = Array.from({ length: days }, (_, i) => {
    const key = new Date(today - (days - 1 - i) * DAY).toISOString().slice(0, 10);
    return { key, count: views[key] ?? 0 };
  });
  const top = ceiling(Math.max(...columns.map((column) => column.count)));
  const shown = active !== null && columns[active];

  return (
    <figure>
      <figcaption className="title mb-6 text-2xl">Page views each day</figcaption>
      <div className="flex gap-3">
        <div className="relative h-56 w-10 flex-shrink-0 text-right text-sm text-mute" aria-hidden="true">
          {[top, top / 2, 0].map((tick) => (
            <span key={tick} className="absolute right-0 -translate-y-1/2" style={{ top: `${(1 - tick / top) * 100}%` }}>{tick.toLocaleString(LOCALE)}</span>
          ))}
        </div>
        <div className="relative min-w-0 flex-1">
          {[0, 50, 100].map((place) => <span key={place} aria-hidden="true" className="absolute inset-x-0 h-px bg-line" style={{ top: `calc(${place / 100} * 14rem)` }} />)}
          <div className="relative flex h-56" onPointerLeave={() => setActive(null)}>
            {columns.map((column, i) => (
              <div key={column.key} className="flex h-full min-w-0 flex-1 items-end justify-center px-px" onPointerEnter={() => setActive(i)} onPointerDown={() => setActive(i)}>
                <span
                  className={`block w-full max-w-[24px] rounded-t transition-colors ${i === active ? 'bg-accent' : 'bg-ink'}`}
                  style={{ height: `${(column.count / top) * 100}%` }}
                />
              </div>
            ))}
          </div>
          {shown && (
            <p
              className="night pointer-events-none absolute -top-2 z-10 -translate-y-full whitespace-nowrap rounded-xl px-3 py-2 text-sm"
              style={{ left: `${((active + 0.5) / days) * 100}%`, transform: `translate(${-(active / Math.max(days - 1, 1)) * 100}%, -100%)` }}
            >
              <strong>{shown.count.toLocaleString(LOCALE)}</strong> on {dayName(shown.key)}
            </p>
          )}
          <div className="mt-2 flex justify-between text-sm text-mute" aria-hidden="true">
            <span>{dayName(columns[0].key)}</span>
            <span>{dayName(columns.at(-1).key)}</span>
          </div>
        </div>
      </div>
      <details className="mt-4">
        <summary className="inline-flex min-h-[2.75rem] cursor-pointer items-center font-semibold underline underline-offset-4">See the numbers</summary>
        <div className="mt-2 max-h-72 max-w-xs overflow-y-auto">
          <table className="w-full">
            <thead><tr className="text-left"><th className="py-1.5">Day</th><th className="text-right">Views</th></tr></thead>
            <tbody>
              {columns.toReversed().map((column) => (
                <tr key={column.key} className="border-t border-line"><td className="py-1.5">{dayName(column.key)}</td><td className="text-right">{column.count.toLocaleString(LOCALE)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
};

export default DailyChart;
