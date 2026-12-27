// Everything that ties the store to India: how numbers and dates are written, when a day
// starts, tax and addresses.
export const LOCALE = 'en-IN';
export const TIME_ZONE = 'Asia/Kolkata';

const GST_RATE = 0.18;
export const GST_LABEL = 'GST at 18%';
export const gstIn = (total) => Math.round(total - total / (1 + GST_RATE));

export const STATES = [
  'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh',
  'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry',
  'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand',
  'West Bengal'
];

export const mobileNumber = {
  type: 'tel',
  autoComplete: 'tel',
  placeholder: '98765 43210',
  pattern: '(\\+91[ \\-]?)?[6-9][0-9]{4} ?[0-9]{5}',
  title: 'A 10-digit mobile number'
};

// The state a PIN code belongs to, from its first digits. A few codes cross a border, so
// this fills in a form for people to check. It never overrules them.
const PIN_STATES = [
  [/^11/, 'Delhi'], [/^1[23]/, 'Haryana'], [/^160/, 'Chandigarh'], [/^1[456]/, 'Punjab'], [/^17/, 'Himachal Pradesh'],
  [/^194/, 'Ladakh'], [/^1[89]/, 'Jammu and Kashmir'], [/^(24[89]|263)/, 'Uttarakhand'], [/^2[0-8]/, 'Uttar Pradesh'],
  [/^3[0-4]/, 'Rajasthan'], [/^3[6-9]/, 'Gujarat'], [/^403/, 'Goa'], [/^4[0-4]/, 'Maharashtra'], [/^4[5-8]/, 'Madhya Pradesh'],
  [/^49/, 'Chhattisgarh'], [/^50/, 'Telangana'], [/^5[1-3]/, 'Andhra Pradesh'], [/^5[6-9]/, 'Karnataka'], [/^605/, 'Puducherry'],
  [/^6[0-4]/, 'Tamil Nadu'], [/^6[7-9]/, 'Kerala'], [/^737/, 'Sikkim'], [/^744/, 'Andaman and Nicobar Islands'],
  [/^7[0-4]/, 'West Bengal'], [/^7[5-7]/, 'Odisha'], [/^78/, 'Assam'], [/^79[012]/, 'Arunachal Pradesh'], [/^79[34]/, 'Meghalaya'],
  [/^795/, 'Manipur'], [/^796/, 'Mizoram'], [/^79[78]/, 'Nagaland'], [/^799/, 'Tripura'], [/^8(1[4-6]|2[5-9]|3)/, 'Jharkhand'], [/^8[0-5]/, 'Bihar']
];

const isPin = (pin) => /^[1-9][0-9]{5}$/.test(pin);
export const stateOf = (pin) => (isPin(pin) ? PIN_STATES.find(([start]) => start.test(pin))?.[1] ?? null : null);

// Working days from the shop in Bengaluru.
const daysTo = (pin) => {
  if (/^56/.test(pin)) return 1;
  if (/^5/.test(pin)) return 2;
  if (/^[46]/.test(pin)) return 3;
  if (/^(744|79|78|737|19|18)/.test(pin)) return 7;
  return 4;
};

const DAY = 86_400_000;
const weekday = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: TIME_ZONE });
const isSunday = (date) => weekday.format(date) === 'Sun';
const hour = new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: TIME_ZONE });

// When something ordered now arrives. Orders leave the same day until 2 pm, and nothing
// moves on Sundays. Returns null for something that is not a PIN code.
export const arrivalAt = (pin, now = new Date()) => {
  if (!isPin(pin)) return null;
  let left = daysTo(pin) + (Number(hour.format(now)) >= 14 ? 1 : 0);
  let date = now;
  while (left > 0) {
    date = new Date(date.getTime() + DAY);
    if (!isSunday(date)) left -= 1;
  }
  return date;
};

const arrival = new Intl.DateTimeFormat(LOCALE, { weekday: 'long', day: 'numeric', month: 'long', timeZone: TIME_ZONE });
export const arrivalDay = (date) => arrival.format(new Date(date));
