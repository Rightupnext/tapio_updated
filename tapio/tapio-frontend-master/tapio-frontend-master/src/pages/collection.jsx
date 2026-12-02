import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import ProductCard from "../components/ui/ProductCard";
import { fetchProducts } from "../store/slices/product.slice";
import { FilterOutlined, CloseOutlined } from "@ant-design/icons";

/* ── Skeleton card ── */
const SkeletonCard = () => (
  <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 animate-pulse">
    <div className="h-40 sm:h-48 bg-white/10" />
    <div className="p-3 sm:p-4 space-y-3">
      <div className="h-3 bg-white/10 rounded-full w-1/2 mx-auto" />
      <div className="h-4 bg-white/10 rounded-full w-3/4 mx-auto" />
      <div className="h-4 bg-white/10 rounded-full w-1/3 mx-auto" />
      <div className="h-8 bg-white/10 rounded-full mt-4" />
    </div>
  </div>
);

const Collection = () => {
  const dispatch = useDispatch();
  const { slug } = useParams();

  const { list: products, loading } = useSelector((state) => state.products);

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [stockFilter, setStockFilter] = useState(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    if (slug) setSelectedCategories([slug]);
    else setSelectedCategories([]);
  }, [slug]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileFilterOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileFilterOpen]);

  const categories = [
    ...new Set(products.map((p) => p.category?.slug).filter(Boolean)),
  ];

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const clearAll = () => {
    setSelectedCategories([]);
    setStockFilter(null);
  };

  const filteredProducts = products.filter((p) => {
    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(p.category?.slug);
    const stockMatch =
      stockFilter === null ||
      (stockFilter ? p.currentStock > 0 : p.currentStock <= 0);
    return categoryMatch && stockMatch && p.isActive;
  });

  const activeFilterCount =
    selectedCategories.length + (stockFilter !== null ? 1 : 0);

  /* ── Shared filter panel content ── */
  const FilterPanel = ({ onApply }) => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-white text-base tracking-wide">Filters</h3>
        <button
          onClick={clearAll}
          className="text-xs text-violet-400 hover:text-violet-300 border border-violet-500/40 px-3 py-1 rounded-full transition-colors"
        >
          Clear all
        </button>
      </div>

      {/* Category */}
      <div className="mb-6">
        <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold mb-3">
          Category
        </p>
        <div className="space-y-1">
          {categories.map((cat) => {
            const active = selectedCategories.includes(cat);
            return (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={`
                  w-full flex items-center justify-between
                  px-3 py-2 rounded-lg text-sm text-left
                  transition-all duration-150
                  ${active
                    ? "bg-violet-600/20 text-violet-300 border border-violet-500/40"
                    : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                  }
                `}
              >
                <span className="capitalize">{cat.replace(/-/g, " ")}</span>
                {active && (
                  <span className="w-2 h-2 rounded-full bg-violet-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stock */}
      <div className="mb-6">
        <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold mb-3">
          Availability
        </p>
        <div className="space-y-1">
          {[
            { label: "In Stock", value: true },
            { label: "Out of Stock", value: false },
          ].map(({ label, value }) => {
            const active = stockFilter === value;
            return (
              <button
                key={label}
                onClick={() => setStockFilter(active ? null : value)}
                className={`
                  w-full flex items-center justify-between
                  px-3 py-2 rounded-lg text-sm text-left
                  transition-all duration-150
                  ${active
                    ? "bg-violet-600/20 text-violet-300 border border-violet-500/40"
                    : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                  }
                `}
              >
                <span>{label}</span>
                {active && (
                  <span className="w-2 h-2 rounded-full bg-violet-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Apply button — mobile only */}
      {onApply && (
        <div className="mt-auto pt-4">
          <button
            onClick={onApply}
            className="w-full bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold py-3 rounded-xl transition-colors"
          >
            Show {filteredProducts.length} result{filteredProducts.length !== 1 ? "s" : ""}
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="relative min-h-screen bg-[#0a0014] px-4 sm:px-6 lg:px-10 xl:px-16 py-10 sm:py-14 overflow-hidden">

      {/* Ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex justify-center">
        <div className="w-[min(700px,100%)] h-72 bg-violet-700/15 blur-[100px] rounded-full" />
      </div>

    

      <div className="relative z-10 flex gap-6 lg:gap-8 items-start">

        {/* ── Desktop sidebar ── */}
        <aside className="hidden md:flex flex-col w-56 lg:w-64 shrink-0 sticky top-6 bg-white/5 border border-white/10 rounded-2xl p-4 lg:p-5">
          <FilterPanel />
        </aside>

        {/* ── Main content ── */}
        <div className="flex-1 min-w-0">

          {/* Mobile toolbar */}
          <div className="flex items-center justify-between mb-5 md:hidden">
            <p className="text-gray-400 text-sm">
              {loading ? "Loading..." : `${filteredProducts.length} products`}
            </p>
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="flex items-center gap-2 text-sm font-semibold text-white bg-white/5 border border-white/10 hover:border-violet-500/50 px-4 py-2 rounded-xl transition-all"
            >
              <FilterOutlined className="text-violet-400" />
              Filters
              {activeFilterCount > 0 && (
                <span className="bg-violet-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full leading-none">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Desktop result count */}
          <p className="hidden md:block text-gray-500 text-sm mb-5">
            {loading ? "" : `${filteredProducts.length} product${filteredProducts.length !== 1 ? "s" : ""} found`}
          </p>

          {/* Active filter chips */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {selectedCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className="flex items-center gap-1.5 text-xs text-violet-300 bg-violet-600/15 border border-violet-500/30 px-3 py-1 rounded-full hover:bg-violet-600/30 transition-colors capitalize"
                >
                  {cat.replace(/-/g, " ")}
                  <CloseOutlined style={{ fontSize: 10 }} />
                </button>
              ))}
              {stockFilter !== null && (
                <button
                  onClick={() => setStockFilter(null)}
                  className="flex items-center gap-1.5 text-xs text-violet-300 bg-violet-600/15 border border-violet-500/30 px-3 py-1 rounded-full hover:bg-violet-600/30 transition-colors"
                >
                  {stockFilter ? "In Stock" : "Out of Stock"}
                  <CloseOutlined style={{ fontSize: 10 }} />
                </button>
              )}
            </div>
          )}

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
              {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 gap-3">
              <svg className="w-12 h-12 text-violet-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-500 text-sm">No products match your filters.</p>
              <button
                onClick={clearAll}
                className="mt-1 text-violet-400 text-sm border border-violet-500/50 px-5 py-2 rounded-full hover:bg-violet-600 hover:text-white transition-all duration-200"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Mobile filter drawer ── */}
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden
          ${mobileFilterOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setMobileFilterOpen(false)}
      />

      {/* Drawer panel */}
      <div
        className={`
          fixed top-0 right-0 z-50 h-full w-[80vw] max-w-xs
          bg-[#120025] border-l border-white/10
          flex flex-col p-5
          transition-transform duration-300 ease-in-out
          md:hidden
          ${mobileFilterOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-white text-base">Filters</h3>
          <button
            onClick={() => setMobileFilterOpen(false)}
            className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <CloseOutlined style={{ fontSize: 16 }} />
          </button>
        </div>

        {/* Scrollable filter content */}
        <div className="flex-1 overflow-y-auto overscroll-contain pr-1">
          <FilterPanel onApply={() => setMobileFilterOpen(false)} />
        </div>
      </div>
    </div>
  );
};

export default Collection;