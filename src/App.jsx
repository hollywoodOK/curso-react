import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CartProvider from "./context/CartProvider";
import { AuthProvider } from "./context/AuthContext.jsx";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import AuthPage from "./pages/AuthPage";
import AdminProducts from "./pages/AdminProducts";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/productos" element={<Products />} />
              <Route path="/producto/:id" element={<ProductDetail />} />
              <Route path="/carrito" element={<Cart />} />
              <Route path="/login" element={<AuthPage mode="login" />} />
              <Route path="/registro" element={<AuthPage mode="register" />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/admin" element={<AdminProducts />} />
              </Route>
              <Route path="/products" element={<Navigate to="/productos" replace />} />
              <Route path="/cart" element={<Navigate to="/carrito" replace />} />
              <Route path="*" element={<main className="container page-content"><h1>Página no encontrada</h1><p>La dirección que buscás no existe.</p></main>} />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
