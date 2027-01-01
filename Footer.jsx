import { Link } from 'react-router-dom';
import Logo from './Logo';
import { config } from '../config';
import { useProducts } from '../context/ProductContext';

export default function Footer() {
  const { categories } = useProducts();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><Logo /><p className="muted">Robotics, electronics and embedded system components for students and project builders in {config.city}.</p></div>
        <div><h4>Quick links</h4><Link to="/products">Products</Link><Link to="/categories">Categories</Link><Link to="/about">About Us</Link><Link to="/contact">Contact</Link><Link to="/admin/login">Admin</Link></div>
        <div><h4>Categories</h4>{categories.slice(0, 6).map((c) => <Link key={c.id} to={`/products?category=${c.id}`}>{c.name}</Link>)}</div>
        <div><h4>Contact</h4>
          <p>Phone: {config.phone || 'To be added'}</p><p>Email: {config.email || 'To be added'}</p><p>{config.address && `${config.address}, `}{config.city}, {config.region}</p>
          <p className="social">{Object.entries(config.social).map(([name, url]) => url
            ? <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>
            : <span key={name} className="muted" title="Link not yet added">{name}</span>)}</p>
        </div>
      </div>
      <div className="container footer-base">© {new Date().getFullYear()} {config.name}. All rights reserved.</div>
    </footer>
  );
}
