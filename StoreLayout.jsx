import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { config } from '../config';
import { useProducts } from '../context/ProductContext';

export default function StoreLayout() {
  const { loading, error } = useProducts();
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      {config.showDemoNotice && <p className="notice">Preview site: prices and stock are sample data, and orders are not sent to anyone.</p>}
      <Navbar />
      <main id="main">{loading ? <p className="loading">Loading…</p> : error ? <p className="loading error">{error}</p> : <Outlet />}</main>
      <Footer />
    </>
  );
}
