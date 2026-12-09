import { useState } from "react";
import { CarritoContext } from "./CartContext";

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [feedback, setFeedback] = useState(null);

  function addToCart(product) {
    setCart((currentCart) => [...currentCart, product]);
    setFeedback((currentFeedback) => ({
      productName: product.name,
      id: currentFeedback ? currentFeedback.id + 1 : 1,
    }));
  }

  function removeFromCart(productIndex) {
    setCart((currentCart) => currentCart.filter((_, index) => index !== productIndex));
  }

  function clearCart() {
    setCart([]);
  }

  const cartCount = cart.length;

  return (
    <CarritoContext.Provider value={{ cart, cartCount, addToCart, removeFromCart, clearCart, feedback, setFeedback }}>
      {children}
    </CarritoContext.Provider>
  );
}

export default CartProvider;
