// UK phone numbers: 10 digits, or 11 when typed with the leading 0.
// A +44 / 0044 / 44 country code (browser autofill adds one) is kept as "+44" + 10 digits.
export const UK_PHONE_PATTERN = '(\\+44|0)?([1-35789]\\d{9}|1\\d{8})'; // a few 01 areas have one digit fewer
export const UK_PHONE_RE = new RegExp(`^(?:${UK_PHONE_PATTERN})$`);
export const UK_PHONE_HINT = 'Please enter a valid UK phone number, e.g. 07123 456789.';

const local = (digits) => digits.slice(0, digits.startsWith('0') ? 11 : 10);

// Drops anything that isn't a digit and trims extra digits. Safe to run on every keystroke.
export function trimUkPhone(value) {
  const raw = String(value ?? '').trim();
  const digits = raw.replace(/\D/g, '');
  const country = digits.match(/^(?:0044|44)(.*)$/);
  if (country) return `+44${country[1].replace(/^0/, '').slice(0, 10)}`;
  // "+" with the 44 not typed yet, or another country's code (left as is, so it fails validation)
  if (raw.startsWith('+')) return `+${digits.slice(0, 15)}`;
  return local(digits);
}
