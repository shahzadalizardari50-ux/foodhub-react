
import { Link, useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";

function Profile() {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6 md:p-10">

      <div className="max-w-xl mx-auto bg-gray-900 rounded-2xl p-8 border border-gray-700">

        <div className="w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center text-4xl font-bold mx-auto mb-5">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <h1 className="text-3xl font-bold text-center">
          My Profile
        </h1>

        <p className="text-gray-400 text-center mt-2 mb-8">
          Welcome, {user.name}
        </p>

        <div className="space-y-4">

          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Name</p>
            <p className="font-semibold">{user.name}</p>
          </div>

          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Email</p>
            <p className="font-semibold break-all">
              {user.email}
            </p>
          </div>

          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Role</p>
            <p className="text-orange-400 font-semibold capitalize">
              {user.role}
            </p>
          </div>

        </div>

      <Link
  to="/admin"
  className="block text-center bg-orange-500 hover:bg-orange-600 rounded-lg py-3 mt-6"
>
  Test Admin Access
</Link>

        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 rounded-lg py-3 mt-4"
        >
          Logout
        </button>

      </div>
    </div>
  );
}

export default Profile;
