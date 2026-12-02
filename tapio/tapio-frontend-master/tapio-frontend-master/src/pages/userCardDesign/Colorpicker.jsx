import { useState, useRef, useCallback } from "react";
import {
  hsvToRgb, rgbToHex, hexToRgb, rgbToHsv,
  PICKER_PRESETS, isGrad,
} from "./colorUtils";

/* ─── Custom Color Picker ─────────────────────────────────────────── */
export default function ColorPicker({ color, onChange, onClose }) {
  const initHsv = rgbToHsv(...hexToRgb(color));
  const [hue,   setHue]   = useState(initHsv[0]);
  const [sat,   setSat]   = useState(initHsv[1]);
  const [val,   setVal]   = useState(initHsv[2]);
  const [hexIn, setHexIn] = useState(color);

  const svRef  = useRef();
  const hueRef = useRef();

  const commit = useCallback((h, s, v) => {
    const hex = rgbToHex(...hsvToRgb(h, s, v));
    setHexIn(hex);
    onChange(hex);
  }, [onChange]);

  const handleSvDrag = useCallback((e) => {
    const rect = svRef.current.getBoundingClientRect();
    const cx = Math.max(0, Math.min(1, (e.clientX - rect.left)  / rect.width));
    const cy = Math.max(0, Math.min(1, (e.clientY - rect.top)   / rect.height));
    const ns = Math.round(cx * 100);
    const nv = Math.round((1 - cy) * 100);
    setSat(ns); setVal(nv); commit(hue, ns, nv);
  }, [hue, commit]);

  const handleSvMouseDown = (e) => {
    handleSvDrag(e);
    const up = () => window.removeEventListener("mousemove", handleSvDrag);
    window.addEventListener("mousemove", handleSvDrag);
    window.addEventListener("mouseup", up, { once: true });
  };

  const handleHueDrag = useCallback((e) => {
    const rect = hueRef.current.getBoundingClientRect();
    const cx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const nh = Math.round(cx * 360);
    setHue(nh); commit(nh, sat, val);
  }, [sat, val, commit]);

  const handleHueMouseDown = (e) => {
    handleHueDrag(e);
    const up = () => window.removeEventListener("mousemove", handleHueDrag);
    window.addEventListener("mousemove", handleHueDrag);
    window.addEventListener("mouseup", up, { once: true });
  };

  const handleHexChange = (e) => {
    const h = e.target.value;
    setHexIn(h);
    if (/^#[0-9a-fA-F]{6}$/.test(h)) {
      const [r2, g2, b2] = hexToRgb(h);
      const [nh, ns, nv] = rgbToHsv(r2, g2, b2);
      setHue(nh); setSat(ns); setVal(nv); onChange(h);
    }
  };

  const hueColor = rgbToHex(...hsvToRgb(hue, 100, 100));

  return (
    <div style={{
      position: "absolute", zIndex: 999, top: 36, left: 0,
      background: "#fff", borderRadius: 14,
      boxShadow: "0 8px 32px rgba(0,0,0,0.22)",
      padding: 16, width: 240, userSelect: "none",
    }}>
      <button
        onClick={onClose}
        style={{ position: "absolute", top: 8, right: 10, background: "none", border: "none", cursor: "pointer", fontSize: 16, color: "#888" }}
      >✕</button>

      {/* SV square */}
      <div
        ref={svRef}
        onMouseDown={handleSvMouseDown}
        style={{
          width: "100%", height: 140, borderRadius: 8, cursor: "crosshair",
          position: "relative", marginBottom: 10,
          background: `linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,${hueColor})`,
        }}
      >
        <div style={{
          position: "absolute",
          left: `calc(${sat}% - 8px)`, top: `calc(${100 - val}% - 8px)`,
          width: 16, height: 16, borderRadius: "50%", border: "2.5px solid #fff",
          boxShadow: "0 0 0 1.5px rgba(0,0,0,0.4)", pointerEvents: "none",
          backgroundColor: rgbToHex(...hsvToRgb(hue, sat, val)),
        }} />
      </div>

      {/* Hue slider */}
      <div
        ref={hueRef}
        onMouseDown={handleHueMouseDown}
        style={{
          width: "100%", height: 14, borderRadius: 7, cursor: "pointer",
          background: "linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)",
          position: "relative", marginBottom: 12,
        }}
      >
        <div style={{
          position: "absolute",
          left: `calc(${(hue / 360) * 100}% - 7px)`, top: -1,
          width: 14, height: 16, borderRadius: 4,
          background: "#fff", boxShadow: "0 0 3px rgba(0,0,0,0.4)",
          border: "1.5px solid #ccc", pointerEvents: "none",
        }} />
      </div>

      {/* Hex input */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <div style={{
          width: 22, height: 22, borderRadius: 4,
          backgroundColor: /^#[0-9a-fA-F]{6}$/.test(hexIn) ? hexIn : color,
          border: "1px solid #ccc", flexShrink: 0,
        }} />
        <span style={{ fontSize: 12, color: "#888" }}>Hex:</span>
        <input
          value={hexIn}
          onChange={handleHexChange}
          style={{ flex: 1, border: "1px solid #ddd", borderRadius: 6, padding: "4px 8px", fontSize: 12, outline: "none", fontFamily: "monospace" }}
        />
      </div>

      {/* Presets */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {PICKER_PRESETS.map((p) => (
          <div
            key={p}
            onClick={() => { onChange(p); onClose(); }}
            style={{
              width: 20, height: 20, borderRadius: 4, backgroundColor: p, cursor: "pointer",
              border: color === p ? "2px solid #1976d2" : "1px solid #ccc",
            }}
          />
        ))}
      </div>
    </div>
  );
}