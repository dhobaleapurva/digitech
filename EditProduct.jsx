import { useParams } from 'react-router-dom';
import AdminHeader from '../components/AdminHeader';
import ProductForm from './ProductForm';
import { useProducts } from '../context/ProductContext';
export default function EditProduct() {
  const { id } = useParams();
  const { products, loading } = useProducts();
  const product = products.find((p) => p.id === id);
  if (loading) return <p className="loading">Loading…</p>;
  return <><AdminHeader title="Edit product" />{product ? <ProductForm key={id} product={product} /> : <p>Product not found.</p>}</>;
}
