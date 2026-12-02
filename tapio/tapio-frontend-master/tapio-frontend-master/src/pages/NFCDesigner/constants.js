export const CARD_W_LANDSCAPE = 1011; // horizontal (default)
export const CARD_H_LANDSCAPE = 638;

export const CARD_W_PORTRAIT = 638;  // vertical
export const CARD_H_PORTRAIT = 1011;

// Legacy exports (horizontal default — keeps backward compat with useCanvas)
export const CARD_W = CARD_W_LANDSCAPE;
export const CARD_H = CARD_H_LANDSCAPE;

/**
 * Returns { w, h } for the given orientation
 * @param {"landscape"|"portrait"} orientation
 */
export function getCardDimensions(orientation) {
  if (orientation === "portrait") {
    return { w: CARD_W_PORTRAIT, h: CARD_H_PORTRAIT };
  }
  return { w: CARD_W_LANDSCAPE, h: CARD_H_LANDSCAPE };
}

export const FONTS = [
  "Georgia", "Palatino", "Garamond", "Courier New",
  "Trebuchet MS", "Impact", "Verdana", "Tahoma",
   "Arial",
  "Times New Roman",
  "Comic Sans MS",
  "Lucida Sans",
  "Segoe UI",
];

export const GRADIENTS = [
  { name: "Sunrise",  stops: ["#f7971e", "#ffd200", "#f7971e"] },
  { name: "Ocean",    stops: ["#2193b0", "#6dd5ed", "#2193b0"] },
  { name: "Lavender", stops: ["#834d9b", "#d04ed6", "#834d9b"] },
  { name: "Mint",     stops: ["#11998e", "#38ef7d", "#11998e"] },
  { name: "Coral",    stops: ["#eb5757", "#000428", "#eb5757"] },
  { name: "Sky",      stops: ["#1c92d2", "#f2fcfe", "#1c92d2"] },
];

export const SWATCHES = [
  "#111827", "#3b6ef0", "#dc2626", "#16a34a",
  "#d97706", "#7c3aed", "#0891b2", "#db2777",
];

export const BG_COLORS = [
  "#ffffff", "#f8f4ef", "#eef4fb", "#f0fdf4",
  "#fefce8", "#fdf2f8", "#eff6ff", "#f9fafb",
];

export const CARD_SPECS = [
  ["Size",   "85.6 × 54 mm"],
  ["DPI",    "300"],
  ["Format", "CR-80"],
  ["Canvas", `${CARD_W} × ${CARD_H}`],
];
export function getCardSpecs(orientation) {
  const { w, h } = getCardDimensions(orientation);

  return [
    ["Size",   "85.6 × 54 mm"],
    ["DPI",    "300"],
    ["Format", "CR-80"],
    ["Canvas", `${w} × ${h}`], // 🔥 dynamic
  ];
}