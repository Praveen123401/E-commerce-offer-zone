import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Verify from "./pages/Verify";
import Logout from "./pages/Logout";
import NotFound from "./pages/NotFound";
import Products from "./pages/Products";
import CartPage from "./pages/CartPage";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import Wishlist from "./pages/Wishlist";
import Profile from "./pages/profile";
import UserDashboard from "./components/UserDashboard";

const router = createBrowserRouter([
  { path: "/", element: <Home />, errorElement: <NotFound /> },
  { path: "/home", element: <Home /> },
  { path: "/products", element: <Products /> },
  { path: "/product/:id", element: <ProductDetails /> },
  { path: "/cart", element: <CartPage /> },
  { path: "/checkout", element: <Checkout /> },
  { path: "/wishlist", element: <Wishlist /> },
  { path: "/profile", element: <Profile /> },
  { path: "/dashboard", element: <UserDashboard /> },
  { path: "/signup", element: <Signup /> },
  { path: "/login", element: <Login /> },
  { path: "/forgot-password", element: <ForgotPassword /> },
  { path: "/verify", element: <Verify /> },
  { path: "/logout", element: <Logout /> },
]);

const App = () => <RouterProvider router={router} />;

export default App;
