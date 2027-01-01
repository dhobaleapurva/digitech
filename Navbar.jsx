import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingCart, User } from 'lucide-react';
import Logo from './Logo';
import SearchBar from './SearchBar';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const links = [['/', 'Home'], ['/products', 'Products'], ['/categories', 'Categories'], ['/about', 'About Us'], ['/contact', 'Contact']];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const { customer } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => setOpen(false), [location]);
  return (
    <header className="header">
      <div className="container header-top">
        <button className="icon-btn menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <Logo />
        <SearchBar id="nav-search" onSearch={(q) => navigate(`/products?q=${encodeURIComponent(q)}`)} />
        <div className="header-actions">
          <Link to="/account" className="icon-btn" aria-label={customer ? 'My account' : 'Log in'}><User size={20} /><span>{customer ? 'My Account' : 'Login'}</span></Link>
          <Link to="/cart" className="icon-btn" aria-label={`Cart, ${count} items`}><ShoppingCart size={20} /><span>Cart</span>{count > 0 && <i className="badge">{count}</i>}</Link>
        </div>
      </div>
      <nav className={`nav ${open ? 'open' : ''}`} aria-label="Main">
        <div className="container">{links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}</div>
      </nav>
    </header>
  );
}
