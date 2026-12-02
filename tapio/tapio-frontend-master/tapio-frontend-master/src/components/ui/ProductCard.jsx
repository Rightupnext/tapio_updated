import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/slices/cart.slice";
import { Link } from "react-router-dom";

const PRODUCT_TYPE_CONFIG = {
  new_arrival: {
    label: "New Arrival",
    badge: "bg-violet-600",
    border: "border-violet-600/30",
    glow: "hover:shadow-violet-500/20",
  },
  best_seller: {
    label: "Best Seller",
    badge: "bg-orange-500",
    border: "border-orange-500/30",
    glow: "hover:shadow-orange-500/20",
  },
};

const ProductCard = ({ product }) => {
  const [hover, setHover] = useState(false);
  const dispatch = useDispatch();

  const resolveImage = (url) => {
    if (!url) return "/placeholder.png";
    if (url.startsWith("http")) return url;
    return `${import.meta.env.VITE_API_BASE_URL}${url}`;
  };

  const getPriceData = (price) => {
    if (!price) return { price: 0, mrp: 0, discount: 0 };
    const calcFinal = (p, d) => (d ? Math.round(p - (p * d) / 100) : p);
    switch (price.role) {
      case "wholesale":
        return {
          price: price.finalPrice ?? calcFinal(price.wholesale_price, price.wholesale_discount),
          mrp: price.wholesale_price,
          discount: price.wholesale_discount || 0,
        };
      case "customer":
        return {
          price: price.finalPrice ?? calcFinal(price.customer_price, price.customer_discount),
          mrp: price.customer_price,
          discount: price.customer_discount || 0,
        };
      default:
        return {
          price: calcFinal(price.customer_price, price.customer_discount),
          mrp: price.customer_price,
          discount: price.customer_discount || 0,
        };
    }
  };

  const { price: displayPrice, mrp, discount } = getPriceData(product.price);
  const images = product.images || [];
  const image1 = images[0]?.url;
  const image2 = images[1]?.url || image1;
  const typeConfig = PRODUCT_TYPE_CONFIG[product.productType] || PRODUCT_TYPE_CONFIG.new_arrival;
  const isOutOfStock = product.currentStock <= 0;
  const isCustom = product?.category?.slug?.toLowerCase() === "custom";

  return (
    <div
      className={`
        group relative flex flex-col h-full
        bg-white/5 backdrop-blur-sm
        border ${typeConfig.border}
        rounded-2xl overflow-hidden
        transition-all duration-300
        hover:shadow-xl ${typeConfig.glow}
        hover:-translate-y-1
      `}
    >
      {/* Badge */}
      <span
        className={`
          absolute top-3 left-3 z-10
          text-[10px] sm:text-xs text-white
          px-2 sm:px-3 py-0.5 sm:py-1
          rounded-full font-semibold tracking-wide
          ${typeConfig.badge}
        `}
      >
        {typeConfig.label}
      </span>

      {/* Out of stock overlay */}
      {isOutOfStock && (
        <div className="absolute inset-0 z-10 bg-black/50 rounded-2xl flex items-center justify-center">
          <span className="text-white text-xs font-bold tracking-widest uppercase bg-black/60 px-4 py-1.5 rounded-full">
            Out of Stock
          </span>
        </div>
      )}

      {/* Image */}
      <Link
        to={`/${product?.category?.name}/${product?.name}`}
        state={{ productId: product._id }}
        className="relative block overflow-hidden bg-gradient-to-br from-[#1a0a2e] to-[#0d0020] h-40 sm:h-48 md:h-52"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <img
          src={resolveImage(hover ? image2 : image1)}
          alt={product.name}
          className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
        />
        {/* Subtle shimmer line */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
      </Link>

      {/* Info */}
      <div className="flex flex-col flex-grow p-3 sm:p-4 gap-1">
        {/* Category */}
        <p className="text-[10px] sm:text-xs text-violet-400 uppercase tracking-widest font-medium text-center">
          {product.category?.name}
        </p>

        {/* Name */}
        <h3 className="text-center text-white font-semibold text-xs sm:text-sm leading-snug line-clamp-2 min-h-[2.5rem]">
          {product.name}
        </h3>

        {/* Discount badge */}
        {discount > 0 && (
          <div className="flex justify-center mt-1">
            <span className="text-[10px] font-bold text-white bg-violet-600 px-2 py-0.5 rounded-full">
              {discount}% OFF
            </span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-baseline justify-center gap-2 mt-1">
          <span className="text-base sm:text-lg font-bold text-white">
            ₹{displayPrice.toLocaleString("en-IN")}
          </span>
          {mrp && mrp !== displayPrice && (
            <span className="text-gray-500 line-through text-xs sm:text-sm">
              ₹{mrp.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {/* CTA */}
        <div className="mt-auto pt-3">
          <Link
            to={isCustom ? `/custom-design/${product?.slug}` : `/${product?.category?.name}/${product?.name}`}
            state={{ productId: product._id }}
          >
            <button
              disabled={isOutOfStock}
              className={`
                w-full py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide
                transition-all duration-200 cursor-pointer
                ${isOutOfStock
                  ? "bg-white/5 text-gray-500 cursor-not-allowed border border-white/10"
                  : "border border-violet-500 text-violet-400 hover:bg-violet-600 hover:text-white hover:border-violet-600 hover:shadow-lg hover:shadow-violet-500/30"
                }
              `}
            >
              {isOutOfStock ? "Unavailable" : "View Details"}
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;