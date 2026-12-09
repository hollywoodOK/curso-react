import { useMemo, useState } from "react";
import { Pagination, Spinner } from "react-bootstrap";
import { FiSearch } from "react-icons/fi";
import { Helmet } from "react-helmet-async";
import styled from "styled-components";
import ProductList from "../components/ProductList";
import { useProducts } from "../hooks/useProducts";

const SearchField = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: 460px;
  margin: 0 0 28px;
  padding: 0 14px;
  border: 1px solid #e9e5dd;
  border-radius: 8px;
  background: #fff;

  &:focus-within {
    border-color: #a65f40;
    box-shadow: 0 0 0 3px rgba(166, 95, 64, 0.12);
  }

  input {
    width: 100%;
    min-height: 46px;
    border: 0;
    outline: 0;
    background: transparent;
  }
`;

const PAGE_SIZE = 6;

function Products() {
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("es");
    return products.filter((product) =>
      `${product.name} ${product.description || ""}`.toLocaleLowerCase("es").includes(normalizedSearch)
    );
  }, [products, search]);
  const pageCount = Math.ceil(filteredProducts.length / PAGE_SIZE);
  const pageProducts = filteredProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <main className="container page-content">
      <Helmet><title>Productos | T de Tienda</title></Helmet>
      <div className="section-heading">
        <p className="eyebrow">NUESTRA SELECCIÓN</p>
        <h1>Productos</h1>
        <p>Encuentra tus favoritos y agrégalos al carrito.</p>
      </div>
      <SearchField>
        <FiSearch aria-hidden="true" />
        <input
          type="search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
          placeholder="Buscar productos..."
          aria-label="Buscar productos"
        />
      </SearchField>
      {loading && <div className="status-message" role="status"><Spinner animation="border" size="sm" /> Cargando productos...</div>}
      {error && <p className="status-message error-message" role="alert">{error}</p>}
      {!loading && !error && pageProducts.length > 0 && <ProductList products={pageProducts} />}
      {!loading && !error && pageProducts.length === 0 && <p className="status-message">No encontramos productos con esa búsqueda.</p>}
      {!loading && !error && pageCount > 1 && (
        <Pagination className="catalog-pagination" aria-label="Paginación del catálogo">
          <Pagination.Prev disabled={page === 1} onClick={() => setPage((current) => current - 1)} />
          {Array.from({ length: pageCount }, (_, index) => (
            <Pagination.Item key={index + 1} active={page === index + 1} onClick={() => setPage(index + 1)}>
              {index + 1}
            </Pagination.Item>
          ))}
          <Pagination.Next disabled={page === pageCount} onClick={() => setPage((current) => current + 1)} />
        </Pagination>
      )}
    </main>
  );
}

export default Products;
