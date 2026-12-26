import { LOCALE, TIME_ZONE } from './india';

const UNITS = [
  ['year', 31_536_000],
  ['month', 2_592_000],
  ['week', 604_800],
  ['day', 86_400],
  ['hour', 3_600],
  ['minute', 60]
];

const relative = new Intl.RelativeTimeFormat(LOCALE, { numeric: 'auto' });

export const timeAgo = (date) => {
  const seconds = (Date.now() - new Date(date)) / 1000;
  const [unit, size] = UNITS.find(([, length]) => seconds >= length) ?? [];
  return unit ? relative.format(-Math.floor(seconds / size), unit) : 'just now';
};

export const longDate = (date) =>
  new Date(date).toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric', timeZone: TIME_ZONE });
