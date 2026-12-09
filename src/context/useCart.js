import { useContext } from "react";
import { CarritoContext } from "./CartContext";

export function useCart() {
  const context = useContext(CarritoContext);

  if (context === null) {
    throw new Error("useCart debe usarse dentro de CartProvider.");
  }

  return context;
}
