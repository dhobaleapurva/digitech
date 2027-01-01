export const isPurchasable = (p) => Boolean(p?.available && p.stock > 0);
export function availabilityLabel(p) {
  if (!p.available) return { text: 'Unavailable', tone: 'off' };
  if (p.stock <= 0) return { text: 'Out of stock', tone: 'off' };
  if (p.stock <= 5) return { text: `Only ${p.stock} left`, tone: 'low' };
  return { text: 'In stock', tone: 'ok' };
}
