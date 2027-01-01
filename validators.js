export const isMobile = (v) => /^[6-9]\d{9}$/.test(v.trim());
export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
export const isPin = (v) => /^[1-9]\d{5}$/.test(v.trim());
const isImageRef = (v) => /^(https?:\/\/|\/)\S+$/.test(v.trim());

export function validateCheckout(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'Enter your full name.';
  if (!isMobile(f.mobile)) e.mobile = 'Enter a 10-digit Indian mobile number.';
  if (f.email.trim() && !isEmail(f.email)) e.email = 'Enter a valid email or leave it blank.';
  if (f.address.trim().length < 8) e.address = 'Enter your flat, building and street.';
  if (!f.area.trim()) e.area = 'Enter your area.';
  if (!f.city.trim()) e.city = 'Enter your city.';
  if (!isPin(f.pin)) e.pin = 'Enter a 6-digit PIN code.';
  else if (f.city.trim().toLowerCase() === 'pune' && !/^41[12]/.test(f.pin)) e.pin = 'Pune PIN codes start with 411 or 412.';
  return e;
}

export function validateProduct(f) {
  const e = {};
  if (!f.name.trim()) e.name = 'Product name is required.';
  if (!f.categoryId) e.categoryId = 'Choose a category.';
  if (!(Number(f.price) > 0)) e.price = 'Price must be greater than 0.';
  if (f.originalPrice !== '' && !(Number(f.originalPrice) >= Number(f.price))) e.originalPrice = 'Original price cannot be lower than the price.';
  if (!f.description.trim()) e.description = 'Description is required.';
  if (!/^\d+$/.test(String(f.stock))) e.stock = 'Stock must be a whole number, 0 or more.';
  if (f.image.trim() && !isImageRef(f.image)) e.image = 'Use a full https:// URL or a path starting with /.';
  if (f.images.split('\n').some((u) => u.trim() && !isImageRef(u))) e.images = 'Each line must be a URL or a /path.';
  if (f.specs.some((s) => !s.key.trim() !== !s.value.trim())) e.specs = 'Fill both the name and value of each specification.';
  return e;
}
