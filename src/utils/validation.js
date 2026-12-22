// Accept common phone formatting; E.164 limits international numbers to 15 digits.
export function validatePhone(value) {
  if (!value?.trim()) return true;
  const digits = value.replace(/\D/g, '');
  return (/^\+?[\d\s().-]+$/.test(value.trim()) && digits.length >= 7 && digits.length <= 15)
    || 'Enter a phone number with 7–15 digits (optional + country code).';
}
