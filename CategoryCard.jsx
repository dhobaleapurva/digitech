import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Radio, BatteryCharging, Bot, Cable, Wifi, Package, Gauge, Cog, CircuitBoard } from 'lucide-react';

const icons = { microcontrollers: Cpu, sensors: Gauge, motors: Cog, robotics: Bot, communication: Radio, power: BatteryCharging, components: CircuitBoard, iot: Wifi, cables: Cable, kits: Package };

export default function CategoryCard({ category }) {
  const Icon = icons[category.id] ?? Cpu;
  return (
    <Link className="card category-card" to={`/products?category=${category.id}`}>
      <div className="category-art">{category.image ? <img src={category.image} alt="" loading="lazy" /> : <Icon size={40} strokeWidth={1.25} />}</div>
      <div className="card-body">
        <h3>{category.name}</h3>
        <p className="muted">{category.description}</p>
        <span className="link">Explore <ArrowRight size={15} /></span>
      </div>
    </Link>
  );
}
