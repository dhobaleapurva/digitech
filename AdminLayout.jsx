import { Navigate, Outlet, useLocation } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import { useAuth } from '../context/AuthContext';

// UI convenience only, not security. Phase 2 must protect the APIs on the server.
export default function AdminLayout() {
  const { admin } = useAuth();
  const location = useLocation();
  if (!admin) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  return <div className="admin"><AdminSidebar /><main className="admin-main"><p className="note">Demo mode: data is stored only in this browser.</p><Outlet /></main></div>;
}
