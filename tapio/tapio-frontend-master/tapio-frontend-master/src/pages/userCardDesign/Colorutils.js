/* ─── Color helpers ──────────────────────────────────────────────── */

export const isGrad = (v) => typeof v === "string" && v.startsWith("linear");

export const cardBg = (color) =>
  isGrad(color) ? { backgroundImage: color } : { backgroundColor: color };

export const fgFor = (color) => {
  if (isGrad(color)) return "#ffffff";
  const c = color.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.55 ? "#111111" : "#ffffff";
};

/* ─── HSV ↔ RGB ─────────────────────────────────────────────────── */

export const hsvToRgb = (h, s, v) => {
  s /= 100; v /= 100;
  const hi = Math.floor(h / 60) % 6;
  const f  = h / 60 - Math.floor(h / 60);
  const p  = v * (1 - s);
  const q  = v * (1 - f * s);
  const t  = v * (1 - (1 - f) * s);
  const [r, g, b] = [
    [v, t, p, p, q, v],
    [q, v, v, t, p, p],
    [p, p, q, v, v, t],
  ].map((ch) => ch[hi]);
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
};

export const rgbToHex = (r, g, b) =>
  "#" + [r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("");

export const hexToRgb = (hex) => {
  const c = hex.replace("#", "");
  return [
    parseInt(c.substring(0, 2), 16),
    parseInt(c.substring(2, 4), 16),
    parseInt(c.substring(4, 6), 16),
  ];
};

export const rgbToHsv = (r, g, b) => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d   = max - min;
  let h = 0;
  if (d !== 0) {
    if      (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else                h = (r - g) / d + 4;
  }
  return [
    Math.round((h * 60 + 360) % 360),
    Math.round(max === 0 ? 0 : (d / max) * 100),
    Math.round(max * 100),
  ];
};

/* ─── Swatch constants ───────────────────────────────────────────── */

export const PICKER_PRESETS = [
  "#c8a94e", "#7b2d8b", "#1a5c96", "#1e8f4e", "#c94040", "#8b4513",
];

export const CARD_COLORS = [
  "#111111", "#ffffff", "#f5e500", "#1565c0", "#e91e8c", "#d32f2f",
];

export const QR_COLORS = [
  "#555555", "#00b8e8", "#7b2d8b", "#00b300",
  "#f5e500", "#ff8800", "#d32f2f", "#e91e8c",
];

export const TEXT_COLORS = ["#ffffff", "#111111"];