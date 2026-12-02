import { Link } from "react-router-dom";
import ProductCard from "../ui/ProductCard";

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

const BestSeller = ({ products = [], loading }) => {
  const bestSellers = products.filter(
    (p) => p.productType === "best_seller" && p.isActive
  );

  return (
    <section className="relative bg-[#0a0014] px-4 sm:px-6 lg:px-10 xl:px-16 py-16 sm:py-20 overflow-hidden">

      {/* Ambient glow — orange/amber tint to differentiate from New Arrivals */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-center"
      >
        <div className="w-[min(700px,100%)] h-80 bg-orange-700/15 blur-[120px] rounded-full" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-72 h-72 bg-orange-900/15 blur-[80px] rounded-full"
      />

      {/* Hero header */}
      <div className="relative z-10 mb-12 sm:mb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">

          {/* Text block */}
          <div className="max-w-lg">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-orange-400 mb-3">
              Customer Favourites
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-100 leading-[1.1] mb-4">
              Our{" "}
              <span className="text-orange-400">
                Best Sellers
              </span>
            </h1>

            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-md">
              The products your peers trust most. Tap-ready, durable, and
              designed to make every handshake memorable.
            </p>
          </div>

          {/* CTA */}
          <Link to="/collection" className="shrink-0 self-start sm:self-auto">
            <button className="
              group flex items-center gap-2
              px-5 py-2.5 rounded-full
              border border-orange-500/60 text-orange-400
              text-sm font-semibold tracking-wide
              hover:bg-orange-500 hover:text-white hover:border-orange-500
              hover:shadow-lg hover:shadow-orange-500/30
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

        {/* Divider */}
        <div className="flex items-center gap-4 mt-10 sm:mt-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-orange-700/40 to-transparent" />
          <h2 className="text-white text-lg sm:text-xl font-bold tracking-wide whitespace-nowrap">
            Best Sellers
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-orange-700/40 to-transparent" />
        </div>
      </div>

      {/* Product grid */}
      <div className="relative z-10">
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : bestSellers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <svg className="w-12 h-12 text-orange-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <p className="text-gray-500 text-sm">No best sellers yet — check back soon.</p>
            <Link to="/collection">
              <button className="mt-2 text-orange-400 text-sm border border-orange-500/50 px-5 py-2 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-200">
                Browse Collection
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 pb-4">
            {bestSellers.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BestSeller;