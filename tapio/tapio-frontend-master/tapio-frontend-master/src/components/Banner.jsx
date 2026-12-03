import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchBanners } from "../store/slices/banner.slice";

const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M3 8h10M9 4l4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SLIDE_INTERVAL = 5000;

/* Height of your fixed/sticky navbar in px. Change this if the banner still gets cut. */
const NAVBAR_HEIGHT = 56;

/* Which part of the image stays visible when it gets cropped by object-cover.
   "center 15%" keeps heads/subjects at the top. Use "center" for a plain center crop,
   or "center top" to never cut the top. */
const BANNER_OBJECT_POSITION = "center 15%";

const getBannerImgUrl = (url) =>
  url ? `${import.meta.env.VITE_API_BASE_URL}${url}` : "";

/* Slider fills its parent (parent must be relative + have a height) */
function UploadedBannerSlider({ banners }) {
  const [current, setCurrent] = useState(0);
  const safeIndex = current >= banners.length ? 0 : current;

  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [banners.length]);

  const activeBanner = banners[safeIndex];
  const mobileUrl = getBannerImgUrl(activeBanner?.images?.mobile?.url);
  const tabletUrl = getBannerImgUrl(activeBanner?.images?.tablet?.url);
  const desktopUrl = getBannerImgUrl(activeBanner?.images?.desktop?.url);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-black">
      <picture>
        {desktopUrl && (
          <source media="(min-width: 1024px)" srcSet={desktopUrl} />
        )}
        {tabletUrl && <source media="(min-width: 768px)" srcSet={tabletUrl} />}
        <img
          src={mobileUrl || tabletUrl || desktopUrl}
          alt={activeBanner?.title || "Banner"}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: BANNER_OBJECT_POSITION }}
        />
      </picture>

      {banners.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous banner"
            onClick={() =>
              setCurrent((prev) => (prev - 1 + banners.length) % banners.length)
            }
            className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white items-center justify-center cursor-pointer transition"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next banner"
            onClick={() => setCurrent((prev) => (prev + 1) % banners.length)}
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white items-center justify-center cursor-pointer transition"
          >
            ›
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {banners.map((b, idx) => (
              <button
                key={b._id || idx}
                type="button"
                aria-label={`Go to banner ${idx + 1}`}
                onClick={() => setCurrent(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === safeIndex ? "w-6 bg-white" : "w-2.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function Banner() {
  const dispatch = useDispatch();
  const banners = useSelector((s) => s.banners.list);

  useEffect(() => {
    if (!banners.length) {
      dispatch(fetchBanners());
    }
  }, [dispatch, banners.length]);

  const activeBanners = banners.filter((b) => b.isActive);

  return <NFCHeroSection banners={activeBanners} />;
}

function NFCHeroSection({ banners = [] }) {
  const navigate = useNavigate();
  const hasBanners = banners.length > 0;

  return (
    <section className="hero-screen relative w-full overflow-hidden bg-[#060608] text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap');

        .font-display { font-family: 'Outfit', sans-serif; }

        /* full screen minus navbar, so the whole banner + button is visible */
        .hero-screen {
          height: calc(100vh - ${NAVBAR_HEIGHT}px);
          min-height: 420px;
        }
        @supports (height: 100dvh) {
          .hero-screen { height: calc(100dvh - ${NAVBAR_HEIGHT}px); }
        }

        .btn-primary-nfc {
          background: linear-gradient(135deg, #752fe3, #00c8ff);
          position: relative;
          overflow: hidden;
          transition: all 0.2s ease;
        }
        .btn-primary-nfc::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
          pointer-events: none;
        }
        .btn-primary-nfc:hover {
          box-shadow: 0 0 32px rgb(115 37 224), 0 8px 24px rgba(0,0,0,0.4);
          transform: translateY(-2px);
        }
      `}</style>

      {/* Banner image = background */}
      {hasBanners && <UploadedBannerSlider banners={banners} />}

      {/* Get Your Card button
          mobile  → bottom center, above the slider dots
          desktop → bottom left */}
      <div className="absolute z-10 bottom-14 left-1/2 -translate-x-1/2 md:left-[5%] md:translate-x-0 md:bottom-16">
        <button
          onClick={() => navigate("/custom-design")}
          className="btn-primary-nfc inline-flex items-center gap-2.5 font-display font-bold text-black text-[0.95rem] px-7 py-3.5 rounded-xl border-0 cursor-pointer"
        >
          Get Your Card
          <ArrowRight />
        </button>
      </div>
    </section>
  );
}