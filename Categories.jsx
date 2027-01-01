import CategoryCard from '../components/CategoryCard';
import { useProducts } from '../context/ProductContext';
export default function Categories() {
  const { categories } = useProducts();
  return <div className="container section"><h1>Categories</h1><div className="grid grid-cats">{categories.map((c) => <CategoryCard key={c.id} category={c} />)}</div></div>;
}
