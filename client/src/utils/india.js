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
