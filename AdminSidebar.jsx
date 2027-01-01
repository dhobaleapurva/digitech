import { NavLink, Link } from 'react-router-dom';
import { LayoutDashboard, Package, PlusSquare, ClipboardList, Users, ExternalLink, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { config } from '../config';

const links = [['dashboard', 'Dashboard', LayoutDashboard], ['products', 'Products', Package], ['products/new', 'Add product', PlusSquare], ['orders', 'Orders', ClipboardList], ['customers', 'Customers', Users]];

export default function AdminSidebar() {
  const { logoutAdmin } = useAuth();
  return (
    <aside className="admin-side">
      <div className="admin-brand">{config.name} <span>Admin</span></div>
      <nav aria-label="Admin">
        {links.map(([to, label, Icon]) => <NavLink key={to} to={`/admin/${to}`} end><Icon size={17} />{label}</NavLink>)}
        <Link to="/"><ExternalLink size={17} />View store</Link>
        <button onClick={logoutAdmin}><LogOut size={17} />Log out</button>
      </nav>
    </aside>
  );
}
