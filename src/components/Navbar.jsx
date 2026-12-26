
import { NavLink, useNavigate } from "react-router";

import useCart from "../hooks/useCart";
import useAuth from "../hooks/useAuth";

function Navbar() {
  const { totalQuantity } = useCart();

  const { user, isLoggedIn, logout } = useAuth();

  const navigate = useNavigate();

  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-orange-500 font-semibold"
      : "text-white hover:text-orange-500";

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">

      <NavLink
        to="/"
        className="text-3xl font-bold text-orange-500"
      >
        FoodHub
      </NavLink>

      <div className="flex flex-wrap items-center gap-5">

        <NavLink to="/" end className={linkStyle}>
          Home
        </NavLink>

        <NavLink to="/menu" className={linkStyle}>
          Menu
        </NavLink>

        <NavLink to="/about" className={linkStyle}>
          About
        </NavLink>

        <NavLink to="/contact" className={linkStyle}>
          Contact
        </NavLink>

        <NavLink to="/api-practice" className={linkStyle}>
          API Practice
        </NavLink>

        {/* Only administrators see this link */}

        {user?.role === "admin" && (
          <NavLink to="/admin" className={linkStyle}>
            Admin
          </NavLink>
        )}

        {/* Only logged-in users see Profile */}

        {isLoggedIn && (
          <NavLink to="/profile" className={linkStyle}>
            Profile
          </NavLink>
        )}

      </div>

      <div className="flex flex-wrap items-center gap-3">

        <NavLink
          to="/cart"
          className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg font-semibold"
        >
          🛒 Cart ({totalQuantity})
        </NavLink>

        {isLoggedIn ? (
          <>
            <span className="text-gray-300 text-sm">
              Hi, {user.name}
            </span>

            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
            >
              Logout
            </button>
          </>
        ) : (
          <NavLink
            to="/login"
            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
          >
            Login
          </NavLink>
        )}

      </div>

    </nav>
  );
}

export default Navbar;
