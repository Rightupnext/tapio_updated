import { useRef } from "react";
import { cardBg, fgFor } from "./Colorutils";
import { TapMoLogo } from "./Uicomponents";

/* ─── Back Card ──────────────────────────────────────────────────── */
export default function BackCard({
  cardColor,
  logoSrc, logoPos, setLogoPos, logoScale,
}) {
  const isNull    = logoPos.x === null;
  const dragging  = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });

  const onMouseDown = (e) => {
    e.stopPropagation();

    let startX = logoPos.x;
    let startY = logoPos.y;

    // If position is null, pin it at current DOM position first
    if (isNull) {
      const parent = e.currentTarget.parentElement.getBoundingClientRect();
      const rect   = e.currentTarget.getBoundingClientRect();
      startX = rect.left - parent.left;
      startY = rect.top  - parent.top;
      setLogoPos({ x: startX, y: startY });
    }

    dragging.current  = true;
    lastMouse.current = { x: e.clientX, y: e.clientY };

    const mm = (me) => {
      if (!dragging.current) return;
      setLogoPos((p) => ({
        x: p.x + me.clientX - lastMouse.current.x,
        y: p.y + me.clientY - lastMouse.current.y,
      }));
      lastMouse.current = { x: me.clientX, y: me.clientY };
    };
    const up = () => {
      dragging.current = false;
      window.removeEventListener("mousemove", mm);
      window.removeEventListener("mouseup",   up);
    };
    window.addEventListener("mousemove", mm);
    window.addEventListener("mouseup",   up);
  };

  return (
    <div style={{
      ...cardBg(cardColor),
      width: "100%", aspectRatio: "1.7/1", borderRadius: 22,
      boxShadow: "0 16px 48px rgba(0,0,0,0.35)",
      display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden", position: "relative", userSelect: "none",
    }}>
      <div
        onMouseDown={onMouseDown}
        style={{
          position: "absolute",
          top:  isNull ? "50%" : logoPos.y,
          left: isNull ? "50%" : logoPos.x,
          transform: isNull ? "translate(-50%,-50%)" : "none",
          width: logoSrc ? 200 : 160, height: 100,
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "grab", zIndex: 10,
        }}
      >
        {logoSrc
          ? (
            <img
              src={logoSrc}
              alt="back-logo"
              draggable={false}
              style={{
                maxWidth: "100%", maxHeight: "100%", objectFit: "contain",
                transform: `scale(${logoScale})`, transformOrigin: "center",
                pointerEvents: "none",
              }}
            />
          )
          : <TapMoLogo color={fgFor(cardColor)} scale={1.5} />
        }
      </div>
    </div>
  );
}