import { useRef } from "react";
import { cardBg, fgFor, isGrad } from "./colorUtils";
import { TapMoLogo, NfcIcon, QrCodeDisplay } from "./Uicomponents";

/* ─── Front Card ─────────────────────────────────────────────────── */
export default function FrontCard({
  cardColor, qrColor, textColor,
  title, subtitle, details,
  logoSrc, logoPos, setLogoPos, logoScale,
  qrUrl,
}) {
  const fg        = textColor && !isGrad(textColor) ? textColor : fgFor(cardColor);
  const dragging  = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });

  /* ── Mouse drag ── */
  const onMouseDown = (e) => {
    e.stopPropagation();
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

  /* ── Touch drag ── */
  const onTouchStart = (e) => {
    e.stopPropagation();
    dragging.current  = true;
    const t           = e.touches[0];
    lastMouse.current = { x: t.clientX, y: t.clientY };

    const tm = (te) => {
      if (!dragging.current) return;
      const t2 = te.touches[0];
      setLogoPos((p) => ({
        x: p.x + t2.clientX - lastMouse.current.x,
        y: p.y + t2.clientY - lastMouse.current.y,
      }));
      lastMouse.current = { x: t2.clientX, y: t2.clientY };
    };
    const up = () => {
      dragging.current = false;
      window.removeEventListener("touchmove", tm);
      window.removeEventListener("touchend",  up);
    };
    window.addEventListener("touchmove", tm, { passive: false });
    window.addEventListener("touchend",  up);
  };

  return (
    <div style={{
      ...cardBg(cardColor),
      width: "100%", aspectRatio: "1.7/1", borderRadius: 22,
      boxShadow: "0 16px 48px rgba(0,0,0,0.35)",
      position: "relative", overflow: "hidden", userSelect: "none",
    }}>
      {/* Draggable logo */}
      <div
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        style={{
          position: "absolute", top: logoPos.y, left: logoPos.x,
          width: logoSrc ? 140 : 130, height: 48,
          display: "flex", alignItems: "center",
          cursor: "grab", touchAction: "none", zIndex: 10,
        }}
      >
        {logoSrc
          ? <img src={logoSrc} alt="logo" draggable={false} style={{ height: 48 * logoScale, maxWidth: 140, objectFit: "contain", pointerEvents: "none" }} />
          : <TapMoLogo color={fg} scale={logoScale} />
        }
      </div>

      {/* NFC icon — top right */}
      <div style={{ position: "absolute", top: 16, right: 16 }}>
        <NfcIcon color={isGrad(qrColor) ? "#fff" : qrColor} size={48} />
      </div>

      {/* Name / title block — bottom left */}
      <div style={{ position: "absolute", bottom: 14, left: 16 }}>
        <div style={{ fontSize: 23, fontWeight: 800, color: fg, fontFamily: "Inter,sans-serif", letterSpacing: -0.5 }}>
          {title || "Your Name"}
        </div>
        {subtitle && (
          <div style={{ fontSize: 18, color: fg, opacity: 0.8, marginTop: 2, fontFamily: "Inter,sans-serif" }}>
            {subtitle}
          </div>
        )}
        {details && (
          <div style={{ fontSize: 18, color: fg, opacity: 0.65, marginTop: 1, fontFamily: "Inter,sans-serif" }}>
            {details}
          </div>
        )}
      </div>

      {/* QR code — bottom right */}
      <div style={{ position: "absolute", bottom: 10, right: 10 }}>
        <QrCodeDisplay url={qrUrl} fgColor={isGrad(qrColor) ? "#000000" : qrColor} size={76} />
      </div>
    </div>
  );
}