import { useState, useEffect, useRef } from "react";
import api, { setAccessToken } from "../api/apiClient.js";

function ApiPractice() {

  // useRef
  const searchRef = useRef(null);
  const formRef = useRef(null);

  // Authentication states
  const [credentials, setCredentials] = useState({
    username: "",
    password: ""
  });

  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authMessage, setAuthMessage] = useState("");

  // API states
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    cuisine: "",
    difficulty: "Easy",
    cookTimeMinutes: ""
  });

  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [postError, setPostError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // Search and pagination states
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const limit = 6;
  const skip = (page - 1) * limit;
  const totalPages = Math.ceil(total / limit);

  const appName = import.meta.env.VITE_APP_NAME || "FoodHub";

  const isDebouncing = search.trim() !== query;

  const busy =
    loading ||
    submitting ||
    deletingId !== null ||
    isDebouncing;

  const inputClass =
    "w-full bg-gray-700 p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50";

  // Login input handler
  function handleLoginChange(e) {
    const { name, value } = e.target;

    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));

    setAuthError("");
  }

  // Login API
  async function loginUser(e) {
    e.preventDefault();

    if (authLoading) return;

    setAuthLoading(true);
    setAuthError("");
    setAuthMessage("");

    try {
      const response = await api.post("/auth/login", {
        username: credentials.username.trim(),
        password: credentials.password,
        expiresInMins: 30
      });

      const receivedToken = response.data.accessToken;

      if (!receivedToken) {
        throw new Error("Access token was not received.");
      }

      setToken(receivedToken);
      setAccessToken(receivedToken);
      setUser(null);

      setAuthMessage("Login successful!");

      setCredentials({
        username: "",
        password: ""
      });

    } catch (error) {
      setAuthError(
        error.response?.data?.message || error.message
      );
    } finally {
      setAuthLoading(false);
    }
  }

  // Get authenticated user
  async function getProfile() {
    if (!token || authLoading) return;

    setAuthLoading(true);
    setAuthError("");
    setAuthMessage("");

    try {
      const response = await api.get("/auth/me");

      setUser(response.data);
      setAuthMessage("Profile loaded successfully!");

    } catch (error) {

      if (error.response?.status === 401) {
        setToken("");
        setAccessToken("");
        setUser(null);
        setAuthError("Session expired. Please login again.");
      } else {
        setAuthError(
          error.response?.data?.message || error.message
        );
      }

    } finally {
      setAuthLoading(false);
    }
  }

  // Logout
  function logoutUser() {
    setToken("");
    setAccessToken("");
    setUser(null);
    setAuthError("");
    setAuthMessage("Logged out successfully.");
  }

  // GET API
  useEffect(() => {
    const controller = new AbortController();

    async function getFoods() {
      setLoading(true);
      setError("");

      try {
        const response = await api.get(
          query ? "/recipes/search" : "/recipes",
          {
            params: {
              ...(query ? { q: query } : {}),
              limit,
              skip
            },
            signal: controller.signal
          }
        );

        if (!controller.signal.aborted) {

          if (!Array.isArray(response.data.recipes)) {
            throw new Error("Invalid API response.");
          }

          setFoods(response.data.recipes);
          setTotal(response.data.total);

          console.log("API Response:", response.data);
        }

      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error.message);
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    getFoods();

    return () => controller.abort();

  }, [retry, query, limit, skip]);

  // Search debouncing
  useEffect(() => {

    if (search.trim() === query) return;

    const timer = setTimeout(() => {
      setLoading(true);
      setPage(1);
      setQuery(search.trim());
    }, 500);

    return () => clearTimeout(timer);

  }, [search, query]);

  // Search input
  function handleSearchChange(e) {
    setSearch(e.target.value);
    resetForm();
    setMessage("");
    setPostError("");
  }

  // Clear search with useRef
  function clearSearch() {

    if (submitting || deletingId !== null) return;

    if (query !== "" || page !== 1) {
      setLoading(true);
    }

    setSearch("");
    setQuery("");
    setPage(1);

    resetForm();

    setMessage("");
    setPostError("");

    // NEW: Automatically focus search input
    searchRef.current?.focus();
  }

  // Pagination
  function changePage(newPage) {

    if (
      busy ||
      newPage < 1 ||
      newPage > totalPages ||
      newPage === page
    ) return;

    resetForm();
    setMessage("");
    setPostError("");
    setLoading(true);
    setPage(newPage);
  }

  function nextPage() {
    changePage(page + 1);
  }

  function previousPage() {
    changePage(page - 1);
  }

  // Food form input handler
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    setMessage("");
    setPostError("");
  }

  // Reset form
  function resetForm() {
    setFormData({
      name: "",
      cuisine: "",
      difficulty: "Easy",
      cookTimeMinutes: ""
    });

    setEditingId(null);
  }

  // Start editing with useRef
  function startEditing(food) {

    if (busy || typeof food.id !== "number") return;

    setEditingId(food.id);

    setFormData({
      name: food.name,
      cuisine: food.cuisine,
      difficulty: food.difficulty,
      cookTimeMinutes: food.cookTimeMinutes
    });

    setMessage("");
    setPostError("");

    // NEW: Automatically scroll to form
    formRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  function cancelEditing() {
    resetForm();
    setMessage("");
    setPostError("");
  }

  // POST and PATCH API
  async function handleSubmit(e) {
    e.preventDefault();

    if (busy) return;

    setMessage("");
    setPostError("");

    const cookingTime = Number(formData.cookTimeMinutes);

    if (
      !formData.name.trim() ||
      !formData.cuisine.trim() ||
      !Number.isInteger(cookingTime) ||
      cookingTime <= 0
    ) {
      setPostError("Please enter valid food details!");
      return;
    }

    setSubmitting(true);

    try {
      const foodData = {
        ...formData,
        name: formData.name.trim(),
        cuisine: formData.cuisine.trim(),
        cookTimeMinutes: cookingTime
      };

      if (editingId !== null) {

        const response = await api.patch(
          `/recipes/${editingId}`,
          foodData
        );

        setFoods(prev =>
          prev.map(food =>
            food.id === editingId
              ? { ...food, ...response.data }
              : food
          )
        );

        setMessage("Food updated successfully!");

      } else {

        const response = await api.post(
          "/recipes/add",
          foodData
        );

        const newFood = {
          ...response.data,
          id: crypto.randomUUID()
        };

        setFoods(prev => [...prev, newFood]);

        setMessage("Food added successfully!");
      }

      resetForm();

    } catch (error) {
      setPostError(
        error.response?.data?.message || error.message
      );
    } finally {
      setSubmitting(false);
    }
  }

  // DELETE API
  async function deleteFood(id) {

    if (busy) return;

    if (!window.confirm("Are you sure you want to delete this food?")) {
      return;
    }

    setDeletingId(id);

    try {

      if (typeof id === "number") {
        await api.delete(`/recipes/${id}`);
      }

      setFoods(prev =>
        prev.filter(food => food.id !== id)
      );

      if (editingId === id) {
        resetForm();
        setMessage("");
        setPostError("");
      }

      alert("Food deleted successfully!");

    } catch (error) {
      alert("Failed to delete food!");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 md:p-8">

      <h1 className="text-4xl font-bold text-center mb-8">
        {appName} - Food Recipes
      </h1>

      {/* Authentication */}

      <div className="max-w-xl mx-auto bg-gray-800 p-6 rounded-xl shadow-lg mb-10">

        <h2 className="text-2xl font-bold text-orange-500 mb-5">
          {appName} Authentication
        </h2>

        {!token ? (

          <form onSubmit={loginUser} className="space-y-4">

            <div className="bg-gray-700 p-4 rounded-lg text-sm">
              <p className="font-bold mb-2">Demo Credentials</p>
              <p>Username: emilys</p>
              <p>Password: emilyspass</p>
            </div>

            <div>
              <label htmlFor="username" className="block mb-2">
                Username
              </label>

              <input
                id="username"
                type="text"
                name="username"
                value={credentials.username}
                onChange={handleLoginChange}
                placeholder="Enter Username"
                autoComplete="username"
                required
                disabled={authLoading}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="password" className="block mb-2">
                Password
              </label>

              <input
                id="password"
                type="password"
                name="password"
                value={credentials.password}
                onChange={handleLoginChange}
                placeholder="Enter Password"
                autoComplete="current-password"
                required
                disabled={authLoading}
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 font-bold p-3 rounded-lg"
            >
              {authLoading ? "Logging in..." : "Login"}
            </button>

          </form>

        ) : (

          <div className="space-y-4">

            <p className="text-green-400 font-semibold">
              Access token received successfully!
            </p>

            <div className="bg-gray-900 p-4 rounded-lg">
              <p className="text-gray-400 mb-2">Access Token</p>

              <p className="text-green-400 break-all">
                {token.slice(0, 20)}...
              </p>
            </div>

            <button
              onClick={getProfile}
              disabled={authLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 font-bold p-3 rounded-lg"
            >
              {authLoading ? "Loading..." : "Get My Profile"}
            </button>

            {user && (

              <div className="bg-gray-700 p-5 rounded-xl">

                <h3 className="text-xl font-bold text-orange-400 mb-4">
                  User Profile
                </h3>

                <p>Name: {user.firstName} {user.lastName}</p>
                <p>Username: {user.username}</p>
                <p>Email: {user.email}</p>
                <p>Gender: {user.gender}</p>

                {user.role && <p>Role: {user.role}</p>}

              </div>

            )}

            <button
              onClick={logoutUser}
              disabled={authLoading}
              className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 font-bold p-3 rounded-lg"
            >
              Logout
            </button>

          </div>

        )}

        {authMessage && (
          <p role="status" className="text-green-400 text-center mt-4">
            {authMessage}
          </p>
        )}

        {authError && (
          <p role="alert" className="text-red-400 text-center mt-4">
            {authError}
          </p>
        )}

      </div>

      {/* Add and Edit Food Form */}

      <form
        ref={formRef}
        id="recipe-form"
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto bg-gray-800 p-6 rounded-xl shadow-lg mb-12 space-y-4 scroll-mt-24"
      >

        <h2 className="text-2xl font-bold text-orange-500">
          {editingId !== null ? "Edit Food" : "Add New Food"}
        </h2>

        <div>
          <label htmlFor="foodName" className="block mb-2">
            Food Name
          </label>

          <input
            id="foodName"
            type="text"
            name="name"
            placeholder="Enter Food Name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={busy}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cuisine" className="block mb-2">
            Cuisine
          </label>

          <input
            id="cuisine"
            type="text"
            name="cuisine"
            placeholder="Enter Cuisine"
            value={formData.cuisine}
            onChange={handleChange}
            required
            disabled={busy}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="difficulty" className="block mb-2">
            Difficulty
          </label>

          <select
            id="difficulty"
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            disabled={busy}
            className={inputClass}
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        <div>
          <label htmlFor="cookingTime" className="block mb-2">
            Cooking Time (Minutes)
          </label>

          <input
            id="cookingTime"
            type="number"
            name="cookTimeMinutes"
            placeholder="Enter Cooking Time"
            value={formData.cookTimeMinutes}
            onChange={handleChange}
            min="1"
            step="1"
            required
            disabled={busy}
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 font-bold p-3 rounded-lg"
        >
          {submitting
            ? "Saving..."
            : editingId !== null
              ? "Save Changes"
              : "+ Add Food"}
        </button>

        {editingId !== null && (

          <button
            type="button"
            onClick={cancelEditing}
            disabled={busy}
            className="w-full bg-gray-600 hover:bg-gray-500 disabled:opacity-50 p-3 rounded-lg"
          >
            Cancel Editing
          </button>

        )}

        {message && (
          <p role="status" className="text-green-400 text-center">
            {message}
          </p>
        )}

        {postError && (
          <p role="alert" className="text-red-400 text-center">
            {postError}
          </p>
        )}

      </form>

      {/* Search Section */}

      <div className="max-w-xl mx-auto mb-8">

        <h2 className="text-2xl font-bold mb-4 text-center">
          Search Food Recipes
        </h2>

        <input
          ref={searchRef}
          type="text"
          aria-label="Search food recipes"
          placeholder="Search Pizza, Chicken, Pasta..."
          value={search}
          onChange={handleSearchChange}
          disabled={submitting || deletingId !== null}
          className="w-full bg-gray-800 p-4 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
        />

        {isDebouncing ? (

          <p className="text-yellow-400 mt-3 text-sm">
            Waiting for you to finish typing...
          </p>

        ) : loading ? (

          <p className="text-orange-400 mt-3 text-sm">
            Loading recipes...
          </p>

        ) : (

          <p className="text-gray-400 mt-3 text-sm">
            Automatic search after 500 milliseconds.
          </p>

        )}

        {(query || search) && (

          <button
            onClick={clearSearch}
            disabled={submitting || deletingId !== null}
            className="w-full bg-gray-700 hover:bg-gray-600 p-3 rounded-lg mt-3"
          >
            Clear Search
          </button>

        )}

      </div>

      {/* Recipe Information */}

      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

        <h2 className="text-2xl font-bold">
          {query
            ? `Search Results for "${query}"`
            : "Available Foods"}
        </h2>

        {!loading && !error && (

          <div className="text-gray-300">
            <p>API Total Recipes: {total}</p>
            <p>Page: {totalPages === 0 ? 0 : page} / {totalPages}</p>
            <p>Currently displayed: {foods.length}</p>
          </div>

        )}

      </div>

      {/* Loading */}

      {loading && (

        <div className="bg-gray-800 rounded-xl text-center p-10">

          <div className="w-10 h-10 border-4 border-gray-600 border-t-orange-500 rounded-full animate-spin mx-auto mb-4"></div>

          <h2 className="text-2xl font-bold">
            Loading Food Recipes...
          </h2>

        </div>

      )}

      {/* Error */}

      {!loading && error && (

        <div className="bg-gray-800 rounded-xl text-center p-10">

          <h2 className="text-2xl font-bold text-red-500">
            Something went wrong!
          </h2>

          <p className="mt-4">{error}</p>

          <button
            onClick={() => {
              setLoading(true);
              setRetry(prev => prev + 1);
            }}
            disabled={busy}
            className="bg-orange-500 px-6 py-3 rounded-lg mt-5"
          >
            Try Again
          </button>

        </div>

      )}

      {/* Empty Results */}

      {!loading && !error && foods.length === 0 && (

        <div className="bg-gray-800 rounded-xl text-center p-10">

          <h2 className="text-2xl font-bold">
            No Foods Found
          </h2>

          <p className="text-gray-400 mt-3">
            Try searching for another food.
          </p>

          {query && (

            <button
              onClick={clearSearch}
              disabled={submitting || deletingId !== null}
              className="bg-orange-500 px-6 py-3 rounded-lg mt-5"
            >
              Show All Foods
            </button>

          )}

        </div>

      )}

      {/* Food Cards */}

      {!loading && !error && (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {foods.map(food => (

            <div
              key={food.id}
              className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-orange-500/20 transition"
            >

              {food.image ? (

                <img
                  src={food.image.replace(
                    "https://cdn.dummyjson.com/",
                    "/images/"
                  )}
                  alt={food.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-56 object-cover"
                />

              ) : (

                <div className="w-full h-56 bg-gray-700 flex items-center justify-center text-gray-400">
                  No Image Available
                </div>

              )}

              <div className="p-5">

                <h2 className="text-2xl font-bold mb-3">
                  {food.name}
                </h2>

                <p className="text-gray-300 mb-2">
                  Cuisine: {food.cuisine}
                </p>

                <p className="text-gray-300 mb-2">
                  Difficulty: {food.difficulty}
                </p>

                <p className="text-yellow-400 mb-2">
                  ⭐ Rating: {food.rating ?? "Not rated yet"}
                </p>

                <p className="text-gray-300">
                  Cooking Time: {food.cookTimeMinutes} minutes
                </p>

                <button
                  onClick={() => startEditing(food)}
                  disabled={typeof food.id !== "number" || busy}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 font-semibold py-3 mt-4 rounded-lg"
                >
                  {editingId === food.id
                    ? "Currently Editing"
                    : "Edit Food"}
                </button>

                <button
                  onClick={() => deleteFood(food.id)}
                  disabled={busy}
                  className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 font-semibold py-3 mt-2 rounded-lg"
                >
                  {deletingId === food.id
                    ? "Deleting..."
                    : "Delete Food"}
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

      {/* Pagination */}

      {!loading && !error && totalPages > 1 && (

        <div className="mt-10">

          <p className="text-center text-gray-400 mb-5">
            API results {skip + 1} to {Math.min(skip + limit, total)} of {total}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">

            <button
              onClick={previousPage}
              disabled={page === 1 || busy}
              className="bg-gray-700 px-5 py-3 rounded-lg disabled:opacity-40"
            >
              ← Previous
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map(pageNumber => (

              <button
                key={pageNumber}
                onClick={() => changePage(pageNumber)}
                disabled={busy}
                aria-current={page === pageNumber ? "page" : undefined}
                className={`px-4 py-3 rounded-lg font-semibold disabled:opacity-40 ${
                  page === pageNumber
                    ? "bg-orange-500"
                    : "bg-gray-700 hover:bg-gray-600"
                }`}
              >
                {pageNumber}
              </button>

            ))}

            <button
              onClick={nextPage}
              disabled={page >= totalPages || busy}
              className="bg-gray-700 px-5 py-3 rounded-lg disabled:opacity-40"
            >
              Next →
            </button>

          </div>

          <p className="text-center text-gray-400 mt-5">
            Page {page} of {totalPages}
          </p>

        </div>

      )}

    </div>
  );
}

export default ApiPractice;