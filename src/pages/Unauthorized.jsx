
import { Link } from "react-router";
import useAuth from "../hooks/useAuth";

function Unauthorized() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-6">

      <div className="max-w-lg text-center">

        <div className="text-7xl mb-6">
          🔒
        </div>

        <h1 className="text-7xl font-bold text-red-500">
          403
        </h1>

        <h2 className="text-3xl font-bold mt-4">
          Access Denied
        </h2>

        <p className="text-gray-400 mt-4">
          You do not have permission to access this page.
        </p>

        {user && (
          <p className="text-orange-400 mt-3">
            Your current role: {user.role}
          </p>
        )}

        <div className="flex flex-wrap justify-center gap-4 mt-8">

          <Link
            to="/"
            className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg"
          >
            Back to Home
          </Link>

          <Link
            to="/profile"
            className="bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-lg"
          >
            My Profile
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Unauthorized;
