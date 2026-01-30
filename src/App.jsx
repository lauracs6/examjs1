import { useState, useEffect } from "react";
import { useImmer } from "use-immer";

import "./App.css";

import Header from "./components/Header";
import Panel from "./components/Panel";
import ProductMatrix from "./components/ProductMatrix";
import Morebar from "./components/Morebar";
import Footer from "./components/Footer";

export default function App() {
  //const [products, setProducts] = useState([]);
  const [products, updateProducts] = useImmer([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(8);
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/data/products.json");
        if (!response.ok) {
          throw new Error("Error al cargar los productos");
        }
        const data = await response.json();
        //setProducts(data);
        updateProducts(() => data);
        // Inicializamos los productos filtrados con todos los productos
        setFilteredProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <div>Cargando productos...</div>;

  const allVisible = visibleCount >= filteredProducts.length;

  /*
  const handleDeleteProduct = (id) => {
    setProducts((prevProducts) =>
      prevProducts.filter((product) => product.id !== id)
    );
  };
  */
  const handleDeleteProduct = (id) => {
    updateProducts((draft) => {
      const index = draft.findIndex((product) => product.id === id);
      if (index !== -1) {
        draft.splice(index, 1); // elimina el producto directamente en el draft
      }
    });
    setFilteredProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleFilter = ({ min, max, fat }) => {
    const filtered = products.filter((product) => {
      // Calcular precio final
      const finalPrice =
        product.price.preu * (1 - product.price.discount / 100);

      // Filtrar por precio
      if (min !== null && finalPrice < min) return false;
      if (max !== null && finalPrice > max) return false;

      // Filtrar por Fat Content
      if (fat) {
        const fatValue = Number(product.characteristics["fat-content"]);
        if (fat === "low" && fatValue > 25) return false;
        if (fat === "medium" && (fatValue <= 25 || fatValue >= 30))
          return false;
        if (fat === "high" && fatValue < 30) return false;
      }

      return true;
    });

    setFilteredProducts(filtered);
    setVisibleCount(8);
  };

  return (
    <div>
      <Header />
      <main>
        <Panel onFilter={handleFilter} />
        {filteredProducts.length === 0 ? (
          <div style={{ textAlign: "center", margin: "2rem" }}>
            No products match the selected filters.
          </div>
        ) : (
          <ProductMatrix
            products={filteredProducts.slice(0, visibleCount)}
            onDelete={handleDeleteProduct}
          />
        )}
        <Morebar
          label={allVisible ? "Show less" : "Show more"}
          onClick={() => {
            if (allVisible) {
              setVisibleCount(8);
            } else {
              setVisibleCount((prev) => prev + 4);
            }
          }}
        />
      </main>
      <Footer />
    </div>
  );
}
