// Accept common phone formatting; E.164 limits international numbers to 15 digits.
export function validatePhone(value) {
  if (!value?.trim()) return true;
  const digits = value.replace(/\D/g, '');
  return (/^\+?[\d\s().-]+$/.test(value.trim()) && digits.length >= 7 && digits.length <= 15)
    || 'Enter a phone number with 7–15 digits (optional + country code).';
}

export const limits = {firstName:80,lastName:80,email:254,phone:40,address:250,objective:2000,jobTitle:120,organization:160,workDescription:5000,degree:160,school:160,skills:1000};
export function validateField(key,value){
 const text=(value||'').trim();
 if(['firstName','lastName','email','skills'].includes(key)&&!text)return 'This field is required';
 if(text.length>(limits[key]||5000))return `Use ${limits[key]||5000} characters or fewer`;
 if(key==='phone')return validatePhone(value);
 if(key==='email'&&text&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text))return 'Enter a valid email';
 if(key==='skills'&&text&&!text.split(',').some(item=>/[\p{L}\p{N}]/u.test(item)))return 'Enter at least one skill';
 return true;
}
