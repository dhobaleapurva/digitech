export function generateOrderId() {
  const day = new Date().toLocaleDateString('en-CA').replaceAll('-', '');
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `DT-${day}-${rand}`;
}
