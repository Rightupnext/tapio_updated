import { Link } from "react-router-dom";
import ProductCard from "../ui/ProductCard";

/* ── Skeleton card shown while loading ── */
const SkeletonCard = () => (
  <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 animate-pulse">
    <div className="h-40 sm:h-48 md:h-52 bg-white/10" />
    <div className="p-3 sm:p-4 space-y-3">
      <div className="h-3 bg-white/10 rounded-full w-1/2 mx-auto" />
      <div className="h-4 bg-white/10 rounded-full w-3/4 mx-auto" />
      <div className="h-4 bg-white/10 rounded-full w-1/3 mx-auto" />
      <div className="h-8 bg-white/10 rounded-full mt-4" />
    </div>
  </div>
);

const NewArrival = ({ products = [], loading }) => {
  const newArrivals = products.filter(
    (p) => p.productType === "new_arrival" && p.isActive
  );

  return (
    <section className="relative bg-[#0a0014] px-4 sm:px-6 lg:px-10 xl:px-16 py-16 sm:py-20 overflow-hidden">

      {/* ── Ambient background glow ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-center"
      >
        <div className="w-[min(700px,100%)] h-80 bg-violet-700/20 blur-[120px] rounded-full" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-72 h-72 bg-violet-900/20 blur-[80px] rounded-full"
      />

      {/* ── Hero header ── */}
      <div className="relative z-10 mb-12 sm:mb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          {/* Text block */}
          <div className="max-w-lg">
            {/* eyebrow */}
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-violet-400 mb-3">
              Smart Technology
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-100 leading-[1.1] mb-4">
              Next-Gen{" "}
              <span className="text-violet-400">
                NFC Solutions
              </span>
            </h1>

            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-md">
              Upgrade your physical interactions with smart, tap-enabled
              technology. Premium PVC &amp; Metal NFC cards for every
              professional need.
            </p>
          </div>

          {/* Show More CTA */}
          <Link to="/collection" className="shrink-0 self-start sm:self-auto">
            <button className="
              group flex items-center gap-2
              px-5 py-2.5 rounded-full
              border border-violet-500/60 text-violet-400
              text-sm font-semibold tracking-wide
              hover:bg-violet-600 hover:text-white hover:border-violet-600
              hover:shadow-lg hover:shadow-violet-500/30
              transition-all duration-200
            ">
              Explore All
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </Link>
        </div>

        {/* Divider with label */}
        <div className="flex items-center gap-4 mt-10 sm:mt-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-violet-700/40 to-transparent" />
          <h2 className="text-white text-lg sm:text-xl font-bold tracking-wide whitespace-nowrap">
            New Arrivals
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-violet-700/40 to-transparent" />
        </div>
      </div>

      {/* ── Product grid ── */}
      <div className="relative z-10">
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : newArrivals.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <svg className="w-12 h-12 text-violet-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <p className="text-gray-500 text-sm">No new arrivals yet — check back soon.</p>
            <Link to="/collection">
              <button className="mt-2 text-violet-400 text-sm border border-violet-500/50 px-5 py-2 rounded-full hover:bg-violet-600 hover:text-white transition-all duration-200">
                Browse Collection
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 pb-4">
            {newArrivals.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default NewArrival;