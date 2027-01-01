import { formatCurrency } from '../utils/formatCurrency';
export default function Price({ product }) {
  return (
    <p className="price">
      {formatCurrency(product.price)}
      {product.originalPrice > product.price && <s aria-label="Original price">{formatCurrency(product.originalPrice)}</s>}
    </p>
  );
}
