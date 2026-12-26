import { Link } from "react-router";

function NotFound() {
  return (
    <div className="text-center py-24">

      <h1 className="text-8xl font-bold text-orange-500">
        404
      </h1>

      <h2 className="text-3xl font-bold mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-500 mt-3 mb-8">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="bg-orange-500 text-white px-6 py-3 rounded-lg"
      >
        Back to Home
      </Link>

    </div>
  );
}

export default NotFound;