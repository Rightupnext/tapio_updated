import { useRef } from "react";
import { Link } from "react-router-dom";

/* ─── accent colors cycled when category has no color ── */
const ACCENT_COLORS = [
  "#7424e1",
  "#0ea5e9",
  "#f59e0b",
  "#10b981",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
  "#f97316",
];
const normalizeCategoryToBrand = (cat, idx) => ({
  name: cat.name,
  slug: cat.slug,
  image: cat.image?.url || null, // may be undefined if no image uploaded
  color: ACCENT_COLORS[idx % ACCENT_COLORS.length],
});

/* ─── placeholder circle when no image ──────────────── */
const PlaceholderCircle = ({ name, color }) => (
  <div
    className="w-full h-full flex items-center justify-center text-xl font-bold"
    style={{ background: `${color}18`, color }}
  >
    {name.charAt(0).toUpperCase()}
  </div>
);

/* ─── single circular brand card ────────────────────── */
const BrandCard = ({ brand, linkBase }) => {
  const color = brand.color || "#7424e1";
  const to = `${linkBase}/${brand.slug}`;

  const src = brand.image
    ? brand.image.startsWith("http")
      ? brand.image
      : `${import.meta.env.VITE_API_BASE_URL || ""}${brand.image}`
    : null;

  return (
    <Link
      to={to}
      aria-label={`Browse ${brand.name}`}
      draggable={false}
      className="
        group relative flex-shrink-0
        flex flex-col items-center gap-2
        no-underline cursor-pointer
      "
    >
      {/* ── Circle ── */}
      <div
        className="
          relative
          w-[72px] h-[72px]
          sm:w-[84px] sm:h-[84px]
          md:w-[152px] md:h-[152px]
          rounded-full overflow-hidden
          border-[2.5px] border-gray-100
          transition-all duration-300 ease-out
          group-hover:-translate-y-[5px] group-hover:scale-[1.08]
          group-hover:border-transparent
          bg-white
        "
      >
        {/* Image or placeholder */}
        {src ? (
          <img
            src={src}
            alt={brand.name}
            draggable={false}
            loading="lazy"
            decoding="async"
            className="
              w-full h-full object-cover object-center
              transition-all duration-300
              group-hover:opacity-[0.15] group-hover:scale-110
            "
          />
        ) : (
          <PlaceholderCircle name={brand.name} color={color} />
        )}

        {/* Hover overlay */}
        <span
          className="
            absolute inset-0 z-10
            flex flex-col items-center justify-center gap-0.5
            opacity-0 translate-y-1.5
            group-hover:opacity-100 group-hover:translate-y-0
            transition-all duration-200 ease-out
            pointer-events-none px-1
          "
        >
          <span
            className="text-[11px] sm:text-[12px] font-bold text-center leading-tight max-w-[60px] truncate"
            style={{ color }}
          >
            {brand.name}
          </span>
          <span
            className="text-[9px] font-semibold tracking-wide"
            style={{ color, opacity: 0.72 }}
          >
            View →
          </span>
        </span>
      </div>

      {/* Outer ring (outside overflow:hidden so not clipped) */}
      <span
        className="
          absolute top-0 left-1/2 -translate-x-1/2
          w-[80px] h-[80px]
          sm:w-[92px] sm:h-[92px]
          md:w-[140px] md:h-[140px]
          rounded-full pointer-events-none
          border-[2.5px] border-transparent
          scale-95 opacity-0
          group-hover:scale-100 group-hover:opacity-100
          transition-all duration-300 ease-out
        "
        style={{ borderColor: color }}
      />

      {/* Name label */}
      <span
        className="
          text-[11px] sm:text-[12px] font-medium
          text-gray-400 text-center
          max-w-[88px] truncate leading-tight
          transition-colors duration-200
          group-hover:text-gray-700
        "
      >
        {brand.name}
      </span>
    </Link>
  );
};

const BrandMarquee = ({
  categories = [], // ← raw category API data
  brands = [], // ← pre-shaped brand data (fallback)
  title = "Shop by category",
  speed = 32,
  gap = 32,
  linkBase = "/collection",
}) => {
  const innerRef = useRef(null);

  const pause = () => {
    if (innerRef.current) innerRef.current.style.animationPlayState = "paused";
  };
  const resume = () => {
    if (innerRef.current) innerRef.current.style.animationPlayState = "running";
  };

  /* Prefer categories prop; fall back to brands prop */
  const items =
    categories.length > 0
      ? categories
          .filter((c) => c.isActive !== false)
          .map(normalizeCategoryToBrand)
      : brands;

  /* Need at least 1 item to render */
  if (items.length === 0) return null;

  /* Double for seamless infinite loop */
  const doubled = [...items, ...items];

  return (
    <section
      className="w-full py-8 overflow-hidden select-none bg-[#100625]"
      aria-label="Shop by category"
    >
      {/* {title && (
        <p className="
          text-center text-[10px] sm:text-[11px] font-semibold
          uppercase tracking-[0.16em] text-gray-400
          mb-6 sm:mb-9 px-4
        ">
          {title}
        </p>
      )} */}

      <div
        className="relative overflow-hidden"
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocusCapture={pause}
        onBlurCapture={resume}
      >
        <style>{`
          @keyframes brand-circle-scroll {
            from { transform: translateX(0); }
            to   { transform: translateX(-50%); }
          }
          .brand-circle-marquee {
            display: flex;
            align-items: center;
            width: max-content;
            animation: brand-circle-scroll ${speed}s linear infinite;
            will-change: transform;
          }
          @media (max-width: 480px) {
            .brand-circle-marquee {
              animation-duration: ${Math.round(speed * 0.7)}s;
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .brand-circle-marquee { animation: none !important; }
          }
        `}</style>

        <div
          ref={innerRef}
          className="brand-circle-marquee"
          style={{ gap, paddingBlock: "12px" }}
        >
          {doubled.map((brand, i) => (
            <BrandCard
              key={`${brand.slug}-${i}`}
              brand={brand}
              linkBase={linkBase}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandMarquee;
