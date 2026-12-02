import { useState, useEffect, useRef, use } from "react";
import { useNavigate } from "react-router-dom";
/* ── tiny SVG icons ── */
const WifiIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 18.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"
      fill="currentColor"
    />
    <path
      d="M7.5 15.5C8.9 14.1 10.4 13.4 12 13.4s3.1.7 4.5 2.1"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M4 12c2.2-2.2 5-3.4 8-3.4s5.8 1.2 8 3.4"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M.5 8.5C3.6 5.4 7.6 3.6 12 3.6s8.4 1.8 11.5 4.9"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const ChipIcon = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
    <rect
      x="9"
      y="9"
      width="14"
      height="14"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <rect
      x="12"
      y="12"
      width="8"
      height="8"
      rx="1"
      fill="currentColor"
      opacity="0.5"
    />
    <line
      x1="9"
      y1="13"
      x2="5"
      y2="13"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line
      x1="9"
      y1="16"
      x2="5"
      y2="16"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line
      x1="9"
      y1="19"
      x2="5"
      y2="19"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line
      x1="23"
      y1="13"
      x2="27"
      y2="13"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line
      x1="23"
      y1="16"
      x2="27"
      y2="16"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line
      x1="23"
      y1="19"
      x2="27"
      y2="19"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line
      x1="13"
      y1="9"
      x2="13"
      y2="5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line
      x1="16"
      y1="9"
      x2="16"
      y2="5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line
      x1="19"
      y1="9"
      x2="19"
      y2="5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line
      x1="13"
      y1="23"
      x2="13"
      y2="27"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line
      x1="16"
      y1="23"
      x2="16"
      y2="27"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line
      x1="19"
      y1="23"
      x2="19"
      y2="27"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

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

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path
      d="M2.5 7l3 3 6-6"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const FEATURES = [
  "Tap-to-share in under 0.3 seconds",
  "Works with all NFC-enabled phones",
  "No app required — ever",
  "Lifetime free profile updates",
];

const STATS = [
  { val: "0.3s", label: "Tap speed" },
  { val: "99%", label: "Device compat." },
  { val: "∞", label: "Profile updates" },
];

const NAV = ["Product", "Pricing", "Enterprise", "Blog"];

export default function NFCHeroSection() {
  const navigate=useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  /* 3-D tilt on mouse move */
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTilt({ x: dy * -18, y: dx * 18 });
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlowPos({ x: 50, y: 50 });
    setHovered(false);
  };

  /* idle float animation when not hovered */
  const [idleAngle, setIdleAngle] = useState(0);
  useEffect(() => {
    let frame;
    const tick = () => {
      if (!hovered) setIdleAngle((a) => a + 0.4);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [hovered]);

  const idleTiltX = hovered
    ? tilt.x
    : Math.sin((idleAngle * Math.PI) / 180) * 6;
  const idleTiltY = hovered
    ? tilt.y
    : Math.cos((idleAngle * Math.PI) / 180) * 4;

  return (
    <div className="bg-[#060608] min-h-screen text-white overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;500;600;700&family=Cabinet+Grotesk:wght@300;400;500;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

        .font-display  { font-family: 'Outfit', sans-serif; }
        .font-body     { font-family: 'Outfit', sans-serif; }
        .font-mono     { font-family: 'DM Mono', monospace; }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeSlideRight {
          from { opacity: 0; transform: translateX(-20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes pulseRing {
          0%   { transform: scale(0.8); opacity: 0.8; }
          70%  { transform: scale(2.2); opacity: 0; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes floatCard {
          0%, 100% { transform: translateY(0px) rotateX(0deg); }
          50%      { transform: translateY(-12px) rotateX(2deg); }
        }
        @keyframes scanLine {
          0%   { top: -10%; opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
        @keyframes dotPulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgb(115 37 224); }
          50%       { opacity: 0.6; box-shadow: 0 0 0 6px rgba(0,255,200,0); }
        }
        @keyframes gradientShift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes nfcPing {
          0%   { transform: scale(1); opacity: 0.9; }
          100% { transform: scale(2.8); opacity: 0; }
        }

        .anim-1 { animation: fadeSlideUp 0.7s 0.1s ease both; }
        .anim-2 { animation: fadeSlideUp 0.7s 0.25s ease both; }
        .anim-3 { animation: fadeSlideUp 0.7s 0.4s ease both; }
        .anim-4 { animation: fadeSlideUp 0.7s 0.55s ease both; }
        .anim-5 { animation: fadeSlideUp 0.7s 0.7s ease both; }

        .shimmer-text {
          background: linear-gradient(
            90deg,
            #752fe3 0%, #752fe3 30%,
            #ffffff 50%,
            #752fe3 70%, #752fe3 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 3s linear infinite;
        }

        .card-holographic {
          background: linear-gradient(
            135deg,
            #0d0d1a 0%,
            #0f1628 25%,
            #091520 50%,
            #0d1a2a 75%,
            #0a0d1a 100%
          );
        }

        .holo-overlay {
          background: linear-gradient(
            105deg,
            transparent 20%,
            rgba(0,255,200,0.04) 30%,
            rgba(100,200,255,0.06) 40%,
            rgba(150,100,255,0.04) 50%,
            transparent 60%
          );
          background-size: 200% 200%;
          animation: gradientShift 6s ease infinite;
        }

        .scan-line {
          position: absolute;
          left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgb(115 37 224), transparent);
          animation: scanLine 4s ease-in-out infinite;
          pointer-events: none;
        }

        .nfc-ring {
          position: absolute;
          border-radius: 50%;
          border: 1.5px solid rgb(115 37 224);
          animation: nfcPing 2s ease-out infinite;
        }

        .glow-border {
          box-shadow:
            0 0 0 1px rgb(115 37 224),
            0 24px 80px rgba(0,0,0,0.8),
            0 0 40px rgba(0,255,200,0.05);
        }

        .btn-primary-nfc {
          background: linear-gradient(135deg, #752fe3, #00c8ff);
          position: relative;
          overflow: hidden;
        }
        .btn-primary-nfc::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
        }
        .btn-primary-nfc:hover {
          box-shadow: 0 0 32px rgb(115 37 224), 0 8px 24px rgba(0,0,0,0.4);
          transform: translateY(-2px);
        }

        .stat-divider {
          width: 1px;
          background: linear-gradient(180deg, transparent, rgb(115 37 224), transparent);
        }
      `}</style>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-center gap-16 lg:gap-24 px-[5%] pt-28 pb-20 overflow-hidden">
        {/* Background mesh */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Top right glow */}
          <div
            className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-10"
            style={{
              background: "radial-gradient(circle, #752fe3, transparent 70%)",
              filter: "blur(60px)",
            }}
          />
          {/* Bottom left glow */}
          <div
            className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full opacity-8"
            style={{
              background: "radial-gradient(circle, #0066ff, transparent 70%)",
              filter: "blur(80px)",
            }}
          />
          {/* Center subtle */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-5"
            style={{
              background: "radial-gradient(ellipse, #752fe3, transparent 60%)",
              filter: "blur(40px)",
            }}
          />

          {/* Grid */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,255,200,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,200,0.025) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />

          {/* Corner accents */}
          <div
            className="absolute top-20 left-[5%] w-16 h-16 opacity-30"
            style={{
              borderTop: "1px solid #752fe3",
              borderLeft: "1px solid #752fe3",
            }}
          />
          <div
            className="absolute bottom-20 right-[5%] w-16 h-16 opacity-30"
            style={{
              borderBottom: "1px solid #752fe3",
              borderRight: "1px solid #752fe3",
            }}
          />
        </div>

        {/* ── LEFT: COPY ── */}
        <div className="relative z-10 max-w-xl flex flex-col items-start text-left">
          {/* Eyebrow badge */}
          <div
            className="anim-1 inline-flex items-center gap-2.5 mb-7 px-3.5 py-1.5 rounded-full"
            style={{
              background: "rgb(115 37 224)",
              border: "0.5px solid rgb(115 37 224)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#752fe3]"
              style={{
                animation: "dotPulse 2s ease infinite",
                boxShadow: "0 0 8px #752fe3",
              }}
            />
            <span className="font-mono text-[0.72rem] text-[#ffff] tracking-[0.12em] uppercase">
              Next-gen Smart Cards
            </span>
          </div>

          {/* Headline */}
          <h1
            className="anim-2 font-display font-extrabold leading-[1.05] tracking-[-0.04em] mb-6"
            style={{ fontSize: "clamp(2.8rem, 5vw, 4.4rem)" }}
          >
            One tap.
            <br />
            <span className="shimmer-text">Every connection.</span>
          </h1>

          {/* Sub */}
          <p
            className="anim-3 font-body font-light text-[#5a6a7a] leading-[1.75] mb-8 max-w-[440px]"
            style={{ fontSize: "clamp(0.95rem, 1.2vw, 1.08rem)" }}
          >
            Tapio NFC cards replace paper business cards forever. Tap any
            phone — share your profile, links, socials, and payment details
            instantly. No app. No friction. Just tap.
          </p>

          {/* Feature list */}
          <ul className="anim-4 list-none m-0 p-0 flex flex-col gap-3 mb-10">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-[#fff]"
                  style={{
                    background: "rgb(115 37 224)",
                    border: "0.5px solid rgb(115 37 224)",
                  }}
                >
                  <CheckIcon />
                </span>
                <span className="font-body text-[0.88rem] text-[#8a9aaa]">
                  {f}
                </span>
              </li>
            ))}
          </ul>

          {/* CTA row */}
          <div className="anim-5 flex flex-wrap items-center gap-4 mb-12">
            <button onClick={()=>navigate('/custom-design')} className="btn-primary-nfc inline-flex items-center gap-2.5 font-display font-bold text-black text-[0.95rem] px-7 py-3.5 rounded-xl border-0 cursor-pointer transition-all duration-200">
              Get Your Card
              <ArrowRight />
            </button>
            <button className="inline-flex items-center gap-2 font-body text-[0.9rem] text-[#5a6a7a] bg-transparent border-0 cursor-pointer hover:text-white transition-colors duration-200 group">
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 group-hover:bg-[rgb(115 37 224)]"
                style={{ border: "0.5px solid rgba(255,255,255,0.1)" }}
              >
                <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
                  <path d="M1 1l8 5-8 5V1z" fill="currentColor" />
                </svg>
              </span>
              See it in action
            </button>
          </div>

          {/* Stats bar */}
          <div
            className="anim-5 flex items-stretch gap-0 rounded-2xl overflow-hidden"
            style={{
              border: "0.5px solid rgba(255,255,255,0.06)",
              background: "rgba(255,255,255,0.02)",
            }}
          >
            {STATS.map((s, i) => (
              <div key={s.label} className="flex items-stretch">
                <div className="flex flex-col items-center justify-center px-7 py-4">
                  <span className="font-display font-bold text-[1.5rem] tracking-tight text-white">
                    {s.val}
                  </span>
                  <span className="font-mono text-[0.68rem] text-[#4a5a6a] tracking-[0.08em] uppercase mt-0.5">
                    {s.label}
                  </span>
                </div>
                {i < STATS.length - 1 && (
                  <div className="stat-divider self-stretch my-4" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: 3D NFC CARD ── */}
        <div
          className="relative z-10 flex items-center justify-center flex-shrink-0"
          style={{ perspective: "1000px", width: "clamp(300px, 40vw, 480px)" }}
        >
          {/* Ambient glow behind card */}
          <div className="absolute inset-0 -z-10 flex items-center justify-center">
            <div
              className="w-[300px] h-[200px] rounded-full opacity-25"
              style={{
                background:
                  "radial-gradient(ellipse, #752fe3, transparent 70%)",
                filter: "blur(40px)",
              }}
            />
          </div>

          {/* NFC pulse rings — behind card */}
          <div
            className="absolute flex items-center justify-center"
            style={{
              width: 60,
              height: 60,
              top: "50%",
              right: "14%",
              transform: "translateY(-50%)",
            }}
          >
            {[0, 0.7, 1.4].map((delay, i) => (
              <span
                key={i}
                className="nfc-ring absolute"
                style={{
                  width: 28 + i * 16,
                  height: 28 + i * 16,
                  animationDelay: `${delay}s`,
                  opacity: 0,
                }}
              />
            ))}
          </div>

          {/* THE CARD */}
          <div
            ref={cardRef}
            className="relative cursor-pointer select-none"
            style={{
              width: "100%",
              maxWidth: 420,
              aspectRatio: "1.586 / 1",
              transform: `rotateX(${idleTiltX}deg) rotateY(${idleTiltY}deg)`,
              transformStyle: "preserve-3d",
              transition: hovered
                ? "transform 0.1s ease"
                : "transform 0.6s ease",
            }}
            onMouseMove={(e) => {
              setHovered(true);
              handleMouseMove(e);
            }}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={() => setHovered(true)}
          >
            {/* Card body */}
            <div
              className="absolute inset-0 rounded-[20px] card-holographic overflow-hidden glow-border"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Holographic overlay */}
              <div className="absolute inset-0 holo-overlay rounded-[20px]" />

              {/* Scan line */}
              <div className="scan-line" />

              {/* Top edge highlight */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgb(115 37 224), rgb(115 37 224), transparent)",
                }}
              />

              {/* Left edge highlight */}
              <div
                className="absolute top-0 left-0 bottom-0 w-px"
                style={{
                  background:
                    "linear-gradient(180deg, rgb(115 37 224), transparent, rgb(115 37 224))",
                }}
              />

              {/* Card content */}
              <div className="absolute inset-0 flex flex-col justify-between p-7">
                {/* Top row */}
                <div className="flex items-start justify-between">
                  {/* Chip */}
                  <div className="text-[#752fe3] opacity-70">
                    <ChipIcon />
                  </div>

                  {/* Brand mark */}
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex items-center gap-1.5">
                      <span className="font-display font-bold text-[0.85rem] tracking-tight text-white/80">
                        Tapio
                      </span>
                      <div
                        className="w-5 h-5 rounded-md flex items-center justify-center"
                        style={{
                          background: "rgb(115 37 224)",
                          border: "0.5px solid rgb(115 37 224)",
                        }}
                      >
                        <WifiIcon />
                      </div>
                    </div>
                    <span className="font-mono text-[0.55rem] text-[#7325e0] tracking-[0.1em]">
                      NFC ENABLED
                    </span>
                  </div>
                </div>

                {/* Center decorative element */}
                <div className="flex items-center justify-center">
                  <div className="relative flex items-center justify-center">
                    {/* Outer ring */}
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{
                        border: "0.5px solid rgb(115 37 224)",
                        background: "rgba(0,255,200,0.03)",
                      }}
                    >
                      {/* Inner ring */}
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{
                          border: "0.5px solid rgb(115 37 224)",
                          background: "rgba(0,255,200,0.05)",
                        }}
                      >
                        {/* Core dot */}
                        <div
                          className="w-3 h-3 rounded-full bg-[#752fe3]"
                          style={{
                            boxShadow: "0 0 12px rgb(115 37 224)",
                            animation: "dotPulse 2s ease infinite",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom row */}
                <div className="flex items-end justify-between">
                  <div>
                    <div className="font-display font-semibold text-white text-[1.05rem] tracking-tight mb-0.5">
                      Alex Rivera
                    </div>
                    <div className="font-body text-[#7325e0] text-[0.7rem] tracking-[0.06em]">
                      Product Designer · Tapio.io/alex
                    </div>
                  </div>

                  {/* Card number style */}
                  <div className="font-mono text-[#1a3a2a] text-[0.6rem] tracking-[0.2em]">
                    •••• •••• •••• 2049
                  </div>
                </div>
              </div>

              {/* Holographic shimmer highlight on hover */}
              {hovered && (
                <div
                  className="absolute inset-0 rounded-[20px] pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, rgba(0,255,200,0.07) 0%, transparent 60%)`,
                  }}
                />
              )}
            </div>

            {/* Card shadow / depth layer */}
            <div
              className="absolute inset-0 rounded-[20px] -z-10"
              style={{
                background: "rgba(0,255,200,0.03)",
                transform: "translateZ(-20px) translateY(16px)",
                filter: "blur(20px)",
              }}
            />
          </div>

          {/* Phone mockup hint below card */}
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-50">
            <div className="w-px h-8 bg-gradient-to-b from-[#752fe3] to-transparent" />
            <span className="font-mono text-[0.6rem] text-[#7325e0] tracking-[0.15em] uppercase whitespace-nowrap">
              Tap any phone
            </span>
          </div>
        </div>
      </section>

     
    </div>
  );
}
