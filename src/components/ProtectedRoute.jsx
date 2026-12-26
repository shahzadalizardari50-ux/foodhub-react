
import {
  Navigate,
  Outlet,
  useLocation
} from "react-router";

import useAuth from "../hooks/useAuth";

function ProtectedRoute({ allowedRoles }) {
  const { user, isLoggedIn } = useAuth();

  const location = useLocation();

  // Check authentication
  if (!isLoggedIn) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  // Check authorization
  if (
    allowedRoles &&
    !allowedRoles.includes(user.role)
  ) {
    return (
      <Navigate
        to="/unauthorized"
        replace
      />
    );
  }

  // Allow access
  return <Outlet />;
}

export default ProtectedRoute;
