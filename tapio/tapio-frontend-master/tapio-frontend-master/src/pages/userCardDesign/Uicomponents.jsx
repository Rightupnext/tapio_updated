import { Nfc, Upload } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import { isGrad } from "./colorUtils";

/* ─── Float label input ──────────────────────────────────────────── */
export function FloatInput({ label, placeholder, value, onChange, type = "text" }) {
  return (
    <div style={{ position: "relative", marginBottom: 14 }}>
      <label style={{
        position: "absolute", top: -9, left: 12,
        fontSize: 11, color: "#888", background: "#fff",
        padding: "0 4px", fontFamily: "Inter,sans-serif",
      }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          width: "100%", border: "1.5px solid #ddd", borderRadius: 8,
          padding: "11px 14px", fontSize: 14, fontFamily: "Inter,sans-serif",
          outline: "none", boxSizing: "border-box", color: "#333",
        }}
        onFocus={(e)  => (e.target.style.borderColor = "#1976d2")}
        onBlur={(e)   => (e.target.style.borderColor = "#ddd")}
      />
    </div>
  );
}

/* ─── Upload button ──────────────────────────────────────────────── */
export function UploadBtn({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex", alignItems: "center", gap: 8,
        background: "#f5f5f5", border: "1.5px solid #ddd", borderRadius: 8,
        padding: "10px 16px", fontSize: 13, fontWeight: 600,
        cursor: "pointer", color: "#333", width: "100%", justifyContent: "center",
      }}
    >
      <Upload size={15} /> {label}
    </button>
  );
}

/* ─── TapMo Logo ─────────────────────────────────────────────────── */
export function TapMoLogo({ color = "#ffffff", scale = 1 }) {
  const s = (n) => n * scale;
  const c = isGrad(color) ? "#ffffff" : color;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: s(5) }}>
      <svg width={s(38)} height={s(38)} viewBox="0 0 42 42" fill="none">
        <rect width="42" height="42" rx="8" fill={c} fillOpacity="0.15" />
        <path d="M14 10 C14 10 10 14 10 21 C10 28 14 32 14 32" stroke={c} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M21 7 L21 35" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M28 10 C28 10 32 14 32 21 C32 28 28 32 28 32" stroke={c} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <circle cx="21" cy="21" r="4" fill={c} />
      </svg>
      <span style={{ fontSize: s(20), fontWeight: 700, color: c, letterSpacing: -0.5, fontFamily: "Inter,sans-serif" }}>
        tapio<sup style={{ fontSize: s(9), fontWeight: 400 }}>.in</sup>
      </span>
    </div>
  );
}

/* ─── NFC Icon ───────────────────────────────────────────────────── */
export function NfcIcon({ color, size = 40 }) {
  const c = isGrad(color) ? "#d32f2f" : color;
  return <Nfc color={c} size={size} strokeWidth={2} />;
}

/* ─── QR Code ─────────────────────────────────────────────────────── */
export function QrCodeDisplay({ url, fgColor, size = 80 }) {
  const safeUrl     = url?.trim() || "https://tapio.cards";
  const safeFg      = isGrad(fgColor) ? "#000000" : fgColor || "#000000";
  const borderColor = isGrad(fgColor) ? "#d32f2f"  : fgColor || "#000000";
  return (
    <div style={{
      border: `3px solid ${borderColor}`, borderRadius: 10,
      background: "#fff", padding: 4,
      display: "inline-flex", alignItems: "center", justifyContent: "center",
    }}>
      <QRCodeCanvas value={safeUrl} size={size} fgColor={safeFg} bgColor="#ffffff" level="M" marginSize={1} />
    </div>
  );
}