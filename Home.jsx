import { Link } from 'react-router-dom';
import { IndianRupee, Wrench, ClipboardCheck, MapPin } from 'lucide-react';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';
import { config } from '../config';

const benefits = [
  [IndianRupee, 'Student-friendly pricing', 'Parts priced with project budgets in mind.'],
  [Wrench, 'Project-focused components', 'A range chosen for academic, IoT and robotics builds.'],
  [ClipboardCheck, 'Easy ordering', 'Add to cart and send an order request in a few steps.'],
  [MapPin, 'Local Pune support', 'Built around the needs of students in Pune.'],
];

export default function Home() {
  const { products, categories } = useProducts();
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>Build Your Ideas. Power Your Projects.</h1>
            <p>Discover affordable robotics, electronics and embedded system components designed for students, innovators and hardware developers.</p>
            <div className="actions"><Link className="btn btn-primary" to="/products">Explore Products</Link><Link className="btn btn-outline" to="/categories">Browse Categories</Link></div>
          </div>
          {config.heroImage
            ? <img className="hero-photo" src={config.heroImage} alt="Development boards, sensors and robotics components" />
            : <div className="hero-bench" role="img" aria-label="Illustrations of an Arduino Uno, ESP32 board, ultrasonic sensor and servo motor">
                {['arduino-uno', 'esp32-devkit', 'hc-sr04', 'servo'].map((n) => <img key={n} className={n} src={`/images/parts/${n}.svg`} alt="" />)}
              </div>}
        </div>
      </section>
      <section className="section container">
        <div className="section-head"><h2>Shop by category</h2><Link className="link" to="/categories">All categories</Link></div>
        <div className="grid grid-cats">{categories.map((c) => <CategoryCard key={c.id} category={c} />)}</div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <div className="section-head"><h2>Featured products</h2><Link className="link" to="/products">View all products</Link></div>
          <div className="grid grid-products">{products.filter((p) => p.featured).slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </div>
      </section>
      <section className="section container">
        <h2>Why choose us?</h2>
        <div className="benefits">{benefits.map(([Icon, t, d]) => <div key={t}><Icon size={22} /><h3>{t}</h3><p className="muted">{d}</p></div>)}</div>
      </section>
      <section className="cta">
        <div className="container">
          <div><h2>Have a Project in Mind?</h2><p>Find the right components to turn your electronics and robotics ideas into reality.</p></div>
          <Link className="btn btn-light" to="/products">Explore Our Products</Link>
        </div>
      </section>
    </>
  );
}
