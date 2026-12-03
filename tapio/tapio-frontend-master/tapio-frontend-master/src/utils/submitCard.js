/**
 * formatCardData
 * Transforms raw editor state into a clean, submission-ready JSON payload.
 * Image fields (profileImg, coverImg, product images) contain object-URL
 * strings when set — in production replace these with actual upload URLs
 * before calling submitCard().
 *
 * @param {object} state  - raw state object from NFCCardEditor
 * @returns {object}      - structured card payload
 */
export function formatCardData(state) {
  const {
    firstName, lastName, company, designation, tagline, about,
    phone, altPhone, whatsapp, email, website, address,
    profileImg, coverImg,
    social, customLinks,
    ytVideos, maps,
    products,
    ctas,
    accent, cardStyle, fontStyle,
  } = state;

  return {
    // ── Identity ────────────────────────────────────────────────────────────
    identity: {
      firstName:   firstName.trim(),
      lastName:    lastName.trim(),
      fullName:    `${firstName} ${lastName}`.trim(),
      company:     company.trim(),
      designation: designation.trim(),
      tagline:     tagline.trim(),
      about:       about.trim(),
    },

    // ── Contact ─────────────────────────────────────────────────────────────
    contact: {
      phone:    phone.trim(),
      altPhone: altPhone.trim(),
      whatsapp: whatsapp.trim(),
      email:    email.trim().toLowerCase(),
      website:  website.trim(),
      address:  address.trim(),
    },

    // ── Images ──────────────────────────────────────────────────────────────
    images: {
      profileImg:
  typeof profileImg === "string"
    ? profileImg
    : profileImg?.preview?.replace(import.meta.env.VITE_API_BASE_URL, "") || "",

coverImg:
  typeof coverImg === "string"
    ? coverImg
    : coverImg?.preview?.replace(import.meta.env.VITE_API_BASE_URL, "") || "",
    },

    // ── Social Links ─────────────────────────────────────────────────────────
    social: Object.fromEntries(
      Object.entries(social)
        .filter(([, v]) => v.trim() !== "")
        .map(([k, v]) => [k, v.trim()])
    ),

    // ── Custom Links ─────────────────────────────────────────────────────────
    customLinks: customLinks
      .filter((l) => l.label.trim() && l.url.trim())
      .map(({ id, label, url }) => ({ id, label: label.trim(), url: url.trim() })),

    // ── Media ────────────────────────────────────────────────────────────────
    media: {
      youtubeVideoIds: ytVideos,
      mapEmbeds:       maps,
    },

    // ── Products / Services ──────────────────────────────────────────────────
    products: products
      .filter((p) => p.title.trim())
      .map(({ id, title, desc, price, url, img }) => ({
        id,
        title: title.trim(),
        desc:  desc.trim(),
        price: price.trim(),
        url:   url.trim(),
        img:
          typeof img === "string"
            ? img.replace(import.meta.env.VITE_API_BASE_URL, "")
            : img?.preview?.replace(import.meta.env.VITE_API_BASE_URL, "") || null,   // replace with CDN URL after upload
      })),

    // ── Call-To-Action config ────────────────────────────────────────────────
    ctas,

    // ── Theme ────────────────────────────────────────────────────────────────
    theme: {
      accentColor: accent,
      cardStyle,   // "white" | "gradient" | "solid"
      fontStyle,   // "modern" | "serif" | "mono"
    },

    // ── Metadata ─────────────────────────────────────────────────────────────
    meta: {
      version:   "1.0",
      createdAt: new Date().toISOString(),
    },
  };
}

/**
 * validateCardData
 * Basic validation before submission.
 * Returns { valid: true } or { valid: false, errors: string[] }
 *
 * @param {object} state - raw editor state
 */
export function validateCardData(state) {
  const errors = [];
  if (!state.firstName.trim()) errors.push("First name is required.");
  if (!state.phone.trim())     errors.push("Primary phone number is required.");
  if (!state.email.trim())     errors.push("Email address is required.");

  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (state.email.trim() && !emailRx.test(state.email.trim()))
    errors.push("Email address is not valid.");

  if (state.website.trim() && !state.website.trim().startsWith("http"))
    errors.push("Website URL must start with http:// or https://.");

  return errors.length === 0
    ? { valid: true,  errors: [] }
    : { valid: false, errors };
}

/**
 * submitCard
 * Posts the formatted card payload to your API endpoint.
 * Replace the URL with your actual backend route.
 *
 * @param {object} state   - raw editor state
 * @returns {Promise<object>} - API response JSON
 */
export async function submitCard(state) {
  const validation = validateCardData(state);
  if (!validation.valid) {
    throw new Error(`Validation failed:\n${validation.errors.join("\n")}`);
  }

  const payload = formatCardData(state);

  // ── Replace this URL with your real API endpoint ─────────────────────────
  const API_URL = "/api/cards";

  const res = await fetch(API_URL, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Server error ${res.status}: ${text}`);
  }

  return res.json();
}
export function buildFormData(payload, rawData, route) {
  const formData = new FormData();

  // ── ROUTE ─────────────────────────────
  formData.append("route", route);

  // ── IDENTITY ──────────────────────────
  Object.entries(payload.identity).forEach(([key, val]) => {
    formData.append(`identity[${key}]`, val || "");
  });

  // ── CONTACT ───────────────────────────
  Object.entries(payload.contact).forEach(([key, val]) => {
    formData.append(`contact[${key}]`, val || "");
  });

  // ── IMAGES (🔥 FINAL FIX) ─────────────

  // ✅ PROFILE IMAGE
  // ✅ PROFILE IMAGE (FINAL FIX)
if (rawData.profileImg?.file instanceof File) {
  formData.append("profileImg", rawData.profileImg.file);
} else if (!payload.images?.profileImg) {
  // 🔥 IMAGE REMOVED
  formData.append("removeProfileImg", "true");
} else if (
  typeof payload.images.profileImg === "string" &&
  !payload.images.profileImg.startsWith("blob:")
) {
  formData.append("existingProfileImg", payload.images.profileImg);
}

 // ✅ COVER IMAGE (FINAL FIX)
if (rawData.coverImg?.file instanceof File) {
  formData.append("coverImg", rawData.coverImg.file);
} else if (!payload.images?.coverImg) {
  // 🔥 IMAGE REMOVED
  formData.append("removeCoverImg", "true");
} else if (
  typeof payload.images.coverImg === "string" &&
  !payload.images.coverImg.startsWith("blob:")
) {
  formData.append("existingCoverImg", payload.images.coverImg);
}

  // ── SOCIAL ────────────────────────────
  Object.entries(payload.social || {}).forEach(([key, val]) => {
    if (val) formData.append(`social[${key}]`, val);
  });

  // ── CUSTOM LINKS ──────────────────────
  payload.customLinks.forEach((item, i) => {
    formData.append(`customLinks[${i}][label]`, item.label || "");
    formData.append(`customLinks[${i}][url]`, item.url || "");
  });

  // ── MEDIA ─────────────────────────────
  (payload.media?.youtubeVideoIds || []).forEach((id, i) => {
    formData.append(`media[youtubeVideoIds][${i}]`, id);
  });

  (payload.media?.mapEmbeds || []).forEach((map, i) => {
    formData.append(`media[mapEmbeds][${i}]`, map);
  });

  // ── PRODUCTS (🔥 FINAL FIX) ───────────
  payload.products.forEach((p, i) => {
    const rawProduct =
      rawData.products?.find((item) => item.id === p.id) ||
      rawData.products?.[i];

    formData.append(`products[${i}][title]`, p.title || "");
    formData.append(`products[${i}][desc]`, p.desc || "");
    formData.append(`products[${i}][price]`, p.price || "");
    formData.append(`products[${i}][url]`, p.url || "");

    // ✅ NEW FILE
    if (rawProduct?.img?.file instanceof File) {
      formData.append(`productImg_${i}`, rawProduct.img.file);
    }

    // ✅ EXISTING IMAGE
    else if (
      p.img &&
      typeof p.img === "string" &&
      !p.img.startsWith("blob:")
    ) {
      formData.append(`products[${i}][existingImg]`, p.img);
    }
  });

  // ── CTAS ──────────────────────────────
  Object.entries(payload.ctas || {}).forEach(([k, v]) => {
    formData.append(`ctas[${k}]`, v ? "true" : "false");
  });

  // ── THEME ─────────────────────────────
  Object.entries(payload.theme || {}).forEach(([k, v]) => {
    formData.append(`theme[${k}]`, v || "");
  });

  // ── META ──────────────────────────────
  Object.entries(payload.meta || {}).forEach(([k, v]) => {
    formData.append(`meta[${k}]`, v || "");
  });

  return formData;
}