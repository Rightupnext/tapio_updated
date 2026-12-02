import { useEffect, useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";

/* ─── loading steps ─────────────────────────────────── */
const STEPS = [
  { pct: 8, label: "Initialising" },
  { pct: 24, label: "Loading assets" },
  { pct: 45, label: "Connecting" },
  { pct: 68, label: "Preparing layout" },
  { pct: 88, label: "Almost there" },
  { pct: 100, label: "Ready" },
];

/* ─── particle system ────────────────────────────────── */
function ParticleCanvas({ active }) {
  const canvasRef = useRef();
  const particles = useRef([]);
  const rafRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const spawn = () => {
      particles.current.push({
        x: Math.random() * canvas.width,
        y: canvas.height + 8,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -(0.4 + Math.random() * 0.8),
        r: 1.5 + Math.random() * 2,
        life: 1,
        decay: 0.004 + Math.random() * 0.006,
        color: Math.random() > 0.5 ? "#1D9E75" : "#5DCAA5",
      });
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (active) {
        if (Math.random() < 0.35) spawn();
      }
      particles.current = particles.current.filter((p) => p.life > 0);
      for (const p of particles.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life * 0.5;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}

/* ─── animated logo ──────────────────────────────────── */
function TapioLogo() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      <motion.svg
        width="52"
        height="52"
        viewBox="0 0 42 42"
        fill="none"
        animate={{ rotate: [0, 0] }}
      >
        <rect width="42" height="42" rx="10" fill="rgba(29,158,117,0.12)" />
        {[
          { d: "M14 10 C14 10 10 14 10 21 C10 28 14 32 14 32", delay: 0.2 },
          { d: "M21 7 L21 35", delay: 0.35 },
          { d: "M28 10 C28 10 32 14 32 21 C32 28 28 32 28 32", delay: 0.5 },
        ].map(({ d, delay }, i) => (
          <motion.path
            key={i}
            d={d}
            stroke="#1D9E75"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay, ease: "easeOut" }}
          />
        ))}
        <motion.circle
          cx="21"
          cy="21"
          initial={{ r: 0, opacity: 0 }}
          animate={{ r: 4, opacity: 1 }}
          transition={{
            duration: 0.4,
            delay: 0.7,
            ease: [0.34, 1.56, 0.64, 1],
          }}
          fill="#1D9E75"
        />
      </motion.svg>

      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: "#ffffff",
          letterSpacing: -0.5,
          fontFamily: "Inter, sans-serif",
        }}
      >
        tapio
        <sup style={{ fontSize: 10, fontWeight: 400, opacity: 0.7 }}>.in</sup>
      </motion.div>
    </motion.div>
  );
}

/* ─── progress bar ───────────────────────────────────── */
function ProgressBar({ pct }) {
  const spring = useSpring(pct, { stiffness: 60, damping: 18 });
  const [display, setDisplay] = useState(pct);

  useEffect(() => {
    spring.set(pct);
    const unsub = spring.on("change", (v) => setDisplay(v));
    return unsub;
  }, [pct]);

  return (
    <div
      style={{
        width: 200,
        height: 2,
        background: "rgba(255,255,255,0.1)",
        borderRadius: 999,
        overflow: "hidden",
      }}
    >
      <motion.div
        style={{
          height: "100%",
          width: `${display}%`,
          background: "#1D9E75",
          borderRadius: 999,
        }}
      />
    </div>
  );
}

/* ─── step dots ──────────────────────────────────────── */
function StepDots({ activeDot }) {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      {STEPS.slice(0, 5).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            background: i <= activeDot ? "#1D9E75" : "rgba(255,255,255,0.2)",
            scale: i === activeDot ? 1.4 : 1,
          }}
          transition={{ duration: 0.3 }}
          style={{ width: 5, height: 5, borderRadius: "50%" }}
        />
      ))}
    </div>
  );
}

/* ─── status label ───────────────────────────────────── */
function StatusLabel({ label }) {
  return (
    <AnimatePresence mode="wait">
      <motion.p
        key={label}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.2 }}
        style={{
          margin: 0,
          fontSize: 11,
          fontWeight: 400,
          color: "rgba(255,255,255,0.35)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          fontFamily: "Inter, sans-serif",
          minHeight: 16,
        }}
      >
        {label}
      </motion.p>
    </AnimatePresence>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN PAGE LOADER COMPONENT
═══════════════════════════════════════════════════════ */
export default function LoadingComponent({ onComplete }) {
  const [pct, setPct] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [done, setDone] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const delays = [0, 600, 900, 700, 800, 600];
    let cumDelay = 0;
    const timers = [];

    STEPS.forEach((step, i) => {
      cumDelay += delays[i];
      timers.push(
        setTimeout(() => {
          setPct(step.pct);
          setStepIdx(Math.min(i, 4));
        }, cumDelay),
      );
    });

    // slight hold at 100%, then fade out
    timers.push(
      setTimeout(() => {
        setDone(true);
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 600);
      }, cumDelay + 700),
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  if (!visible) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            background: "#0a0a0f",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            zIndex: 9999,
            overflow: "hidden",
          }}
        >
          <ParticleCanvas active={!done} />

          <TapioLogo />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
            }}
          >
            <ProgressBar pct={pct} />
            <StepDots activeDot={stepIdx} />
            <StatusLabel label={STEPS[stepIdx]?.label ?? "Ready"} />
          </motion.div>

          {/* Done checkmark burst */}
          <AnimatePresence>
            {done && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                style={{
                  position: "absolute",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "rgba(29,158,117,0.2)",
                  border: "1.5px solid #1D9E75",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <motion.svg
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                >
                  <motion.path
                    d="M5 11.5L9.5 16L17 7"
                    stroke="#1D9E75"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  />
                </motion.svg>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/*
USAGE
─────
Drop <PageLoader /> at the top of your app or route:

  import PageLoader from "./PageLoader";

  export default function App() {
    const [loading, setLoading] = useState(true);

    return (
      <>
        {loading && <PageLoader onComplete={() => setLoading(false)} />}
        <YourAppContent />
      </>
    );
  }

Or in a React Router layout:

  export default function RootLayout() {
    const navigation = useNavigation();
    return (
      <>
        {navigation.state === "loading" && <PageLoader />}
        <Outlet />
      </>
    );
  }

REQUIRED:
  npm install framer-motion
*/
