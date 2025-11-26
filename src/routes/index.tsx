import { Route, Routes, useLocation } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import AuthCheck from "../components/AuthCheck";
import Products from "../pages/products/Products";
import Cart from "../pages/cart/Cart";
import CheckoutPage from "../pages/cart/Checkout";
import Header from "../components/Header";

const BaseRoute = () => {
  const token = localStorage.getItem("token");
  const location = useLocation();

  const hideHeaderOnPages = ["/", "/register"];
  const shouldHideHeader = hideHeaderOnPages.includes(location.pathname);

  return (
    <>
      {token && !shouldHideHeader && <Header />}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/products"
          element={
            <AuthCheck>
              <Products />
            </AuthCheck>
          }
        />
        <Route
          path="/cart"
          element={
            <AuthCheck>
              <Cart />
            </AuthCheck>
          }
        />
        <Route
          path="/checkout"
          element={
            <AuthCheck>
              <CheckoutPage />
            </AuthCheck>
          }
        />
      </Routes>
    </>
  );
};

export default BaseRoute;
