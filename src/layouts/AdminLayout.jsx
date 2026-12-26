
import { NavLink, Outlet } from "react-router";

function AdminLayout() {
  const linkStyle = ({ isActive }) =>
    `block px-4 py-3 rounded-lg transition ${
      isActive
        ? "bg-orange-500 text-white"
        : "text-gray-300 hover:bg-gray-700"
    }`;

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col md:flex-row">

      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-gray-900 p-5 shrink-0">

        <h1 className="text-2xl font-bold text-orange-500 mb-2">
          FoodHub Admin
        </h1>

        <p className="text-gray-400 text-sm mb-8">
          Management Dashboard
        </p>

        <nav className="space-y-3">

          <NavLink to="/admin" end className={linkStyle}>
            📊 Overview
          </NavLink>

          <NavLink to="products" className={linkStyle}>
            🍕 Products
          </NavLink>

          <NavLink to="orders" className={linkStyle}>
            📦 Orders
          </NavLink>

          <NavLink to="users" className={linkStyle}>
            👥 Users
          </NavLink>

          <NavLink to="/" className={linkStyle}>
            🏠 Back to Website
          </NavLink>

        </nav>
      </aside>

      {/* Child pages appear here */}
      <main className="flex-1 min-w-0 p-6 md:p-10">

        <Outlet />

      </main>

    </div>
  );
}

export default AdminLayout;
