
import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router";

// Normal imports
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import PageLoader from "./components/PageLoader";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";

// Lazy-loaded components
const Cart = lazy(() => import("./components/Cart"));
const ApiPractice = lazy(() => import("./components/ApiPractice"));

// Lazy-loaded public pages
const Menu = lazy(() => import("./pages/Menu"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const FoodDetails = lazy(() => import("./pages/FoodDetails"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Lazy-loaded authentication pages
const Login = lazy(() => import("./pages/Login"));
const Profile = lazy(() => import("./pages/Profile"));
const Unauthorized = lazy(() => import("./pages/Unauthorized"));

// Lazy-loaded Admin Dashboard
const AdminLayout = lazy(() => import("./layouts/AdminLayout"));
const Overview = lazy(() => import("./pages/admin/Overview"));
const Products = lazy(() => import("./pages/admin/Products"));
const Orders = lazy(() => import("./pages/admin/Orders"));
const Users = lazy(() => import("./pages/admin/Users"));

function App() {
  const location = useLocation();

  return (
    <>
      <Navbar />

      <ErrorBoundary key={location.pathname}>

        <Suspense fallback={<PageLoader />}>

          <Routes>

            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />

            <Route
              path="/food/:id"
              element={<FoodDetails />}
            />

            <Route
              path="/api-practice"
              element={<ApiPractice />}
            />

            {/* Authentication Routes */}
            <Route path="/login" element={<Login />} />

            <Route
              path="/unauthorized"
              element={<Unauthorized />}
            />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>

              <Route
                path="/profile"
                element={<Profile />}
              />

            </Route>

            {/* Admin Protected Routes */}
            <Route
              element={
                <ProtectedRoute allowedRoles={["admin"]} />
              }
            >

              <Route
                path="/admin"
                element={<AdminLayout />}
              >

                <Route index element={<Overview />} />

                <Route
                  path="products"
                  element={<Products />}
                />

                <Route
                  path="orders"
                  element={<Orders />}
                />

                <Route
                  path="users"
                  element={<Users />}
                />

              </Route>

            </Route>

            {/* 404 Page */}
            <Route path="*" element={<NotFound />} />

          </Routes>

        </Suspense>

      </ErrorBoundary>
    </>
  );
}

export default App;
