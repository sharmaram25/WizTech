import { TIME_ZONE } from './india';

// Where the shop is and when it is open. Shown on About, Help, the footer and invoices.
export const contact = {
  address: ['SP Road, near Town Hall', 'Bengaluru, Karnataka 560002'],
  email: 'hello@wiztech.example',
  phone: '+91 00000 00100',
  hours: 'Monday to Saturday, 10:30 am to 8 pm'
};

const OPENS = 10.5;
const CLOSES = 20;
const clock = new Intl.DateTimeFormat('en-GB', { weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23', timeZone: TIME_ZONE });

export const isOpen = (now = new Date()) => {
  const part = Object.fromEntries(clock.formatToParts(now).map(({ type, value }) => [type, value]));
  const time = Number(part.hour) + Number(part.minute) / 60;
  return part.weekday !== 'Sun' && time >= OPENS && time < CLOSES;
};
