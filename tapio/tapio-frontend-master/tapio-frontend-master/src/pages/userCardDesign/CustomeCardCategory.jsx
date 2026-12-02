import React, { useEffect } from "react";
import ProductCard from "../../components/ui/ProductCard";
import { fetchProducts } from "../../store/slices/product.slice";
import { useDispatch, useSelector } from "react-redux";

function CustomeCardCategory() {
  const dispatch = useDispatch();

  const { list: products, loading } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // ✅ FILTER ONLY "custom" CATEGORY
  const filteredProducts = products.filter(
    (p) => p.category?.slug?.toLowerCase() === "custom"
  );

  if (loading) return <p>Loading...</p>;

  if (!filteredProducts.length) {
    return <p>No products found</p>;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#0a0014] h-min-screen p-4 h-full">
      {filteredProducts.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}

export default CustomeCardCategory;