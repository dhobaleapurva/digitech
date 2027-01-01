import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import QuantityControl from '../components/QuantityControl';
import AddButton from '../components/AddButton';
import Price from '../components/Price';
import Availability from '../components/Availability';
import Empty from '../components/Empty';
import { useProducts } from '../context/ProductContext';
import { isPurchasable } from '../utils/availability';

export default function ProductDetails() {
  const { id } = useParams();
  const { products, categoryName } = useProducts();
  const product = products.find((p) => p.id === id);
  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);
  useEffect(() => { setQty(1); setActive(0); }, [id]);

  if (!product) return <div className="container section"><Empty title="Product not found"><p className="muted">It may have been removed.</p><Link className="btn btn-primary" to="/products">Browse products</Link></Empty></div>;

  const gallery = [product.image, ...(product.images ?? [])].filter(Boolean);
  const specs = Object.entries(product.specifications ?? {});
  const related = products.filter((p) => p.categoryId === product.categoryId && p.id !== id).slice(0, 4);
  return (
    <div className="container section">
      <p className="crumbs"><Link to="/products">Products</Link> / <Link to={`/products?category=${product.categoryId}`}>{categoryName(product.categoryId)}</Link></p>
      <div className="detail">
        <div>
          <ProductImage src={gallery[active]} name={product.name} className="large" />
          {gallery.length > 1 && <div className="thumbs">{gallery.map((src, i) => <button key={src + i} aria-label={`Show image ${i + 1}`} aria-pressed={i === active} onClick={() => setActive(i)}><ProductImage src={src} name={product.name} className="thumb" /></button>)}</div>}
        </div>
        <div>
          <p className="eyebrow">{categoryName(product.categoryId)}</p>
          <h1>{product.name}</h1>
          <Price product={product} />
          <Availability product={product} />
          <p>{product.description}</p>
          {isPurchasable(product) && <div className="buy"><QuantityControl value={Math.min(qty, product.stock)} max={product.stock} label={product.name} onChange={setQty} /><AddButton product={product} quantity={Math.min(qty, product.stock)} /></div>}
          {specs.length > 0 && <><h2 className="h3">Technical specifications</h2>
            <table className="specs"><tbody>{specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table></>}
        </div>
      </div>
      {related.length > 0 && <section className="section"><h2>Related products</h2><div className="grid grid-products">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div></section>}
    </div>
  );
}
