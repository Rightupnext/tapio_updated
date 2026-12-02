/**
 * imageUpload.js
 *
 * Handles extracting base64 image data from Fabric canvas JSON,
 * uploading each image as binary multipart/form-data to the backend,
 * and replacing the base64 src values with the returned CDN/server URLs.
 *
 * Usage:
 *   const cleanJson = await uploadCanvasImages(canvasJson, uploadFn);
 *
 * `uploadFn` receives a File object and must return a URL string.
 * Wire it to your Redux thunk or API service.
 */

/* ── Helpers ─────────────────────────────────────────────── */

/**
 * Convert a base64 data URL to a File (binary Blob with name).
 * @param {string} dataUrl   e.g. "data:image/png;base64,iVBOR..."
 * @param {string} filename  e.g. "canvas-image-0.png"
 * @returns {File}
 */
export function dataUrlToFile(dataUrl, filename) {
  const [header, base64] = dataUrl.split(",");
  const mimeMatch = header.match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : "image/png";
  const ext  = mime.split("/")[1] || "png";
  const binary = atob(base64);
  const bytes  = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new File([bytes], `${filename}.${ext}`, { type: mime });
}

/**
 * Check whether a string is a base64 data URL (not an http/https URL).
 * @param {string} src
 * @returns {boolean}
 */
export function isBase64DataUrl(src) {
  return typeof src === "string" && src.startsWith("data:");
}

/* ── Core processor ──────────────────────────────────────── */

/**
 * Walk through a Fabric canvas JSON object, find every base64 image
 * (objects[].src, backgroundImage.src), upload each one using `uploadFn`,
 * and replace the src with the returned URL.
 *
 * @param {object}   canvasJson  - Raw output of fabric.Canvas.toJSON()
 * @param {Function} uploadFn    - async (file: File) => string (URL)
 * @param {string}   [prefix]    - Optional filename prefix (e.g. "front")
 * @returns {Promise<object>}    - New canvas JSON with URLs instead of base64
 */
export async function uploadCanvasImages(canvasJson, uploadFn, prefix = "img") {
  if (!canvasJson || !uploadFn) return canvasJson;

  // Deep clone so we never mutate the original
  const json = JSON.parse(JSON.stringify(canvasJson));

  let counter = 0;

  /* 1. Upload background image if it is base64 */
  if (json.backgroundImage?.src && isBase64DataUrl(json.backgroundImage.src)) {
    const file = dataUrlToFile(json.backgroundImage.src, `${prefix}-bg`);
    const url  = await uploadFn(file);
    json.backgroundImage.src = url;
  }

  /* 2. Walk all canvas objects */
  if (Array.isArray(json.objects)) {
    for (const obj of json.objects) {
      await uploadObjectImages(obj, uploadFn, prefix, counter);
      counter++;
    }
  }

  return json;
}

/**
 * Recursively process a single Fabric object (handles groups too).
 */
async function uploadObjectImages(obj, uploadFn, prefix, idx) {
  if (!obj) return;

  /* Fabric Image object — has a `src` property */
  if (obj.type === "image" && obj.src && isBase64DataUrl(obj.src)) {
    const file = dataUrlToFile(obj.src, `${prefix}-obj-${idx}`);
    obj.src = await uploadFn(file);
  }

  /* Fabric Group — recurse into children */
  if (obj.type === "group" && Array.isArray(obj.objects)) {
    for (let i = 0; i < obj.objects.length; i++) {
      await uploadObjectImages(obj.objects[i], uploadFn, prefix, `${idx}-${i}`);
    }
  }
}

/* ── Convenience: build multipart FormData for one file ──── */

/**
 * Build a FormData with the image as a binary file field.
 * Send this directly with fetch/axios.
 *
 * @param {File}   file       - from dataUrlToFile()
 * @param {string} fieldName  - FormData field name (default: "image")
 * @returns {FormData}
 */
export function buildImageFormData(file, fieldName = "image") {
  const fd = new FormData();
  fd.append(fieldName, file);
  return fd;
}