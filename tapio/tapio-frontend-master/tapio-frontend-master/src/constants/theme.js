// ── Brand Colors ─────────────────────────────────────────────────────────────
export const COLORS = {
  primary:       "#7424e1",
  primaryLight:  "#ede9fd",
  primaryHover:  "#5a18b5",
  pageBg:        "#f3f4f6",
  white:         "#ffffff",
  border:        "#e5e7eb",
  borderLight:   "#f0f0f0",
  textMain:      "#111827",
  textSub:       "#6b7280",
  textMuted:     "#9ca3af",
  inputBg:       "#f9fafb",
  success:       "#22c55e",
  danger:        "#f87171",
};

// ── Preset accent colors ──────────────────────────────────────────────────────
export const PRESET_COLORS = [
  "#7424e1", "#2563eb", "#059669", "#dc2626", "#d97706", "#0891b2",
];

// ── Tab definitions ───────────────────────────────────────────────────────────
export const TABS = [
  { label: "Basic Info" },
  { label: "Contact"   },
  { label: "Social"    },
  { label: "Media"     },
  { label: "Links"     },
  { label: "Settings"  },
];

// ── Social platforms ──────────────────────────────────────────────────────────
// export const SOCIAL_PLATFORMS = [
//   { key: "instagram", label: "Instagram",  color: "#E1306C" },
//   { key: "linkedin",  label: "LinkedIn",   color: "#0A66C2" },
//   { key: "twitter",   label: "Twitter / X",color: "#1DA1F2" },
//   { key: "facebook",  label: "Facebook",   color: "#1877F2" },
//   { key: "youtube",   label: "YouTube",    color: "#FF0000" },
//   { key: "github",    label: "GitHub",     color: "#24292e" },
//   { key: "telegram",  label: "Telegram",   color: "#2CA5E0" },
//   { key: "tiktok",    label: "TikTok",     color: "#010101" },
//   { key: "threads",   label: "Threads",    color: "#000000" },
//   { key: "pinterest", label: "Pinterest",  color: "#E60023" },
// ];

// // ── Default form state ────────────────────────────────────────────────────────
// export const DEFAULT_STATE = {
//   firstName:   "Priya",
//   lastName:    "Sharma",
//   company:     "PixelForge Agency",
//   designation: "Brand Strategist",
//   tagline:     "Crafting stories that convert.",
//   about:       "Helping founders build unforgettable brands since 2018. Specialised in visual identity & digital growth.",
//   phone:       "+91 98200 11223",
//   altPhone:    "",
//   whatsapp:    "+91 98200 11223",
//   email:       "priya@pixelforge.in",
//   website:     "https://pixelforge.in",
//   address:     "12B, Bandra West, Mumbai 400050",
//   profileImg:  null,
//   coverImg:    null,
//   social: {
//     instagram:"", linkedin:"", twitter:"", facebook:"",
//     youtube:"",   github:"",   telegram:"", tiktok:"",
//     threads:"",   pinterest:"",
//   },
//   customLinks: [],
//   ytVideos:    [],
//   maps:        [],
//   products:    [{ id: 1, title:"", desc:"", price:"", url:"", img: null }],
//   ctas: {
//     saveContact: true,
//     callNow:     true,
//     whatsapp:    true,
//     sendEmail:   true,
//     openWebsite: false,
//   },
//   accent:     "#7424e1",
//   cardStyle:  "white",
//   fontStyle:  "modern",
// };
export const SOCIAL_PLATFORMS = [
  { key: "instagram", label: "Instagram",  color: "#E1306C" },
  { key: "linkedin",  label: "LinkedIn",   color: "#0A66C2" },
  { key: "twitter",   label: "Twitter / X",color: "#1DA1F2" },
  { key: "facebook",  label: "Facebook",   color: "#1877F2" },
  { key: "youtube",   label: "YouTube",    color: "#FF0000" },
  { key: "github",    label: "GitHub",     color: "#24292e" },
  { key: "telegram",  label: "Telegram",   color: "#2CA5E0" },
  { key: "tiktok",    label: "TikTok",     color: "#010101" },
  { key: "threads",   label: "Threads",    color: "#000000" },
  { key: "pinterest", label: "Pinterest",  color: "#E60023" },
];

// ── Default form state ────────────────────────────────────────────────────────
export const DEFAULT_STATE = {
  firstName:   "",
  lastName:    "",
  company:     "",
  designation: "",
  tagline:     "",
  about:       "",
  phone:       "",
  altPhone:    "",
  whatsapp:    "",
  email:       "",
  website:     "",
  address:     "",
  profileImg:  null,
  coverImg:    null,
  social: {
    instagram:"", linkedin:"", twitter:"", facebook:"",
    youtube:"",   github:"",   telegram:"", tiktok:"",
    threads:"",   pinterest:"",
  },
  customLinks: [],
  ytVideos:    [],
  maps:        [],
  products:    [{ id: 1, title:"", desc:"", price:"", url:"", img: null }],
  ctas: {
    saveContact: true,
    callNow:     true,
    whatsapp:    true,
    sendEmail:   true,
    openWebsite: false,
  },
  accent:     "#7424e1",
  cardStyle:  "white",
  fontStyle:  "modern",
};