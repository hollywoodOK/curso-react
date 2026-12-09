import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        if (!db) {
          const response = await fetch("/productos.json");

          if (!response.ok) {
            throw new Error("No se pudo cargar el catálogo de ejemplo.");
          }

          setProducts(await response.json());
          return;
        }

        const snapshot = await getDocs(collection(db, "products"));
        setProducts(snapshot.docs.map((product) => {
          const data = product.data();
          return { id: product.id, ...data, price: Number(data.price) };
        }));
      } catch (loadError) {
        setError(loadError.message || "No se pudo cargar el catálogo.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return { products, loading, error };
}
