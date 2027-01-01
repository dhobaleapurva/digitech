export default function AdminHeader({ title, children }) {
  return <header className="admin-head"><h1>{title}</h1><div>{children}</div></header>;
}
