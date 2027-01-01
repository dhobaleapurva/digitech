import { Link } from 'react-router-dom';
import ProductImage from './ProductImage';
import AddButton from './AddButton';
import Price from './Price';
import Availability from './Availability';
import { useProducts } from '../context/ProductContext';

export default function ProductCard({ product }) {
  const { categoryName } = useProducts();
  const to = `/products/${product.id}`;
  return (
    <article className="card product-card">
      <Link to={to} tabIndex={-1} aria-hidden="true"><ProductImage src={product.image} name={product.name} /></Link>
      <div className="card-body">
        <p className="eyebrow">{categoryName(product.categoryId)}</p>
        <h3><Link to={to}>{product.name}</Link></h3>
        <p className="muted clamp">{product.description}</p>
        <Price product={product} />
        <Availability product={product} />
        <div className="card-actions">
          <Link className="btn btn-outline" to={to}>View details</Link>
          <AddButton product={product} />
        </div>
      </div>
    </article>
  );
}
