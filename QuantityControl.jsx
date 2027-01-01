import { Minus, Plus } from 'lucide-react';
export default function QuantityControl({ value, max, onChange, label }) {
  return (
    <div className="qty" role="group" aria-label={`Quantity of ${label}`}>
      <button type="button" aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}><Minus size={15} /></button>
      <output>{value}</output>
      <button type="button" aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(value + 1)}><Plus size={15} /></button>
    </div>
  );
}
