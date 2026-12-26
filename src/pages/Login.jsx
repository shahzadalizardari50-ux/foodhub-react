
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import useAuth from "../hooks/useAuth";

function Login() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      const destination =
        location.state?.from?.pathname ||
        (user.role === "admin" ? "/admin" : "/profile");

      navigate(destination, { replace: true });
    }
  }, [user, navigate, location.state]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    setErrors(prev => ({
      ...prev,
      [name]: ""
    }));

    setLoginError("");
  }

  function validateForm() {
    const newErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password =
        "Password must have at least 8 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoginError("");
    setLoading(true);

    try {
      const result = await login(
        formData.email.trim(),
        formData.password
      );

      if (
        result === false ||
        result?.success === false
      ) {
        setLoginError(
          result?.message ||
          "Invalid email or password"
        );
      }
    } catch (error) {
      setLoginError(
        error.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function fillDemoAccount(role) {
    if (role === "admin") {
      setFormData({
        email: "admin@foodhub.com",
        password: "admin123"
      });
    } else {
      setFormData({
        email: "customer@foodhub.com",
        password: "customer123"
      });
    }

    setErrors({});
    setLoginError("");
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md bg-gray-900 border border-gray-700 rounded-2xl p-8">

        <h1 className="text-3xl font-bold text-orange-500 text-center">
          FoodHub Login
        </h1>

        <p className="text-gray-400 text-center mt-2 mb-8">
          Login to your account
        </p>

        {loginError && (
          <div className="bg-red-950 border border-red-500 text-red-400 p-3 rounded-lg mb-5">
            {loginError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-5">

          <div>
            <label htmlFor="email" className="block mb-2">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              autoComplete="email"
              className={`w-full bg-gray-800 border rounded-lg px-4 py-3 outline-none focus:border-orange-500 ${
                errors.email
                  ? "border-red-500"
                  : "border-gray-700"
              }`}
            />

            {errors.email && (
              <p className="text-red-400 text-sm mt-2">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block mb-2">
              Password
            </label>

            <div className="flex gap-2">

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                className={`w-full min-w-0 bg-gray-800 border rounded-lg px-4 py-3 outline-none focus:border-orange-500 ${
                  errors.password
                    ? "border-red-500"
                    : "border-gray-700"
                }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                className="bg-gray-700 hover:bg-gray-600 px-4 rounded-lg"
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

            {errors.password && (
              <p className="text-red-400 text-sm mt-2">
                {errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 py-3 rounded-lg font-bold transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <div className="border-t border-gray-700 mt-8 pt-6">

          <h2 className="font-semibold mb-4">
            Demo Accounts
          </h2>

          <div className="grid grid-cols-2 gap-3">

            <button
              type="button"
              onClick={() => fillDemoAccount("admin")}
              className="bg-orange-500/20 text-orange-400 border border-orange-500 rounded-lg py-3 hover:bg-orange-500/30"
            >
              Admin Account
            </button>

            <button
              type="button"
              onClick={() => fillDemoAccount("customer")}
              className="bg-blue-500/20 text-blue-400 border border-blue-500 rounded-lg py-3 hover:bg-blue-500/30"
            >
              Customer Account
            </button>

          </div>

          <p className="text-gray-400 text-sm mt-4">
            Select a demo account to fill its credentials,
            then click Login. For learning purposes only.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;
