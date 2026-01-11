import React, { useEffect } from "react";
import ProductList from "../components/ProductList";
import { useProductsStore } from "../stores/useProductsStore";

export default function ProductListingPage() {
  const loadProducts = useProductsStore((state) => state.loadProducts);
  const loading = useProductsStore((state) => state.loading);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);
  return (
    <div>
      <h1>Products</h1>
      <hr />

      {loading && <h1>Loading....</h1>}

      <ProductList />
    </div>
  );
}