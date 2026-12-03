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

  if (loading) {
    return (
      <section className="bg-[#0a0014] py-16 flex items-center justify-center text-white/70 text-sm">
        Loading custom cards...
      </section>
    );
  }

  if (!filteredProducts.length) {
    return (
      <section className="bg-[#0a0014] py-16 flex items-center justify-center text-white/70 text-sm px-4 text-center">
        No custom card products found.
      </section>
    );
  }

  return (
    <section className="bg-[#0a0014] px-4 sm:px-6 lg:px-10 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {filteredProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default CustomeCardCategory;