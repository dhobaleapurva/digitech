import { availabilityLabel } from '../utils/availability';
export default function Availability({ product }) {
  const { text, tone } = availabilityLabel(product);
  return <p className={`stock stock-${tone}`}>{text}</p>;
}
