// Options and validation shared by the appointment request wizard.

export const TIME_WINDOWS = [
  { value: 'morning', label: 'Morning', hint: '8am to 12pm' },
  { value: 'afternoon', label: 'Afternoon', hint: '12pm to 5pm' },
  { value: 'evening', label: 'Evening', hint: 'after 5pm' },
  { value: 'any', label: 'Any time', hint: 'I am flexible' },
] as const;

export const ASAP = 'asap';
export const OTHER_REASON = 'other';

export const SELF_PAY = 'Self-pay';
export const OTHER_INSURER = 'Other';

/** Common insurers and networks accepted by Dubai dental clinics. */
export const INSURERS = [
  'Daman',
  'Thiqa',
  'AXA / GIG Gulf',
  'Allianz Care',
  'Bupa Global',
  'Cigna',
  'MetLife',
  'Sukoon (Oman Insurance)',
  'Orient Insurance',
  'ADNIC',
  'Neuron',
  'NAS',
  'NextCare',
  'Mednet',
  'Aetna',
  'Now Health',
];

export const UAE_PHONE = /^(\+971|00971|0)?5\d{8}$|^(\+971|00971|0)?[2-9]\d{7}$/;
// Visitors may use a home-country mobile: any international number in + format
export const INTL_PHONE = /^\+(?!971)\d{8,15}$/;
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const cleanPhoneNumber = (phone: string) => phone.replace(/[\s\-()]/g, '');
export const isValidPhone = (phone: string) => {
  const clean = cleanPhoneNumber(phone);
  return UAE_PHONE.test(clean) || INTL_PHONE.test(clean);
};

export const STEPS = [
  { title: 'What do you need?', short: 'Reason' },
  { title: 'When would suit you?', short: 'When' },
  { title: 'About you', short: 'Your details' },
  { title: 'Review and send', short: 'Review' },
] as const;
