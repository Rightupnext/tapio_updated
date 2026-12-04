const multer = require("multer");
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

// ============================
// 📦 MULTER CONFIG
// ============================
const storage = multer.memoryStorage();
const upload = multer({ storage });

// ============================
// 📁 FOLDER RESOLVER
// ============================
const getUploadDir = (fieldname) => {
  if (fieldname === "category") return "uploads/category";
  if (
    fieldname === "banner" ||
    fieldname === "mobile" ||
    fieldname === "tablet" ||
    fieldname === "desktop"
  )
    return "uploads/banner";
  if (fieldname === "images") return "uploads/product";
  if (fieldname === "companyProfile") return "uploads/company";
  if (fieldname === "logo") return "uploads/logo";
  if (fieldname === "frontFile") return "uploads/front";
  if (fieldname === "backFile") return "uploads/back";
  if (fieldname === "objectFile") return "uploads/object";
  if (fieldname === "profileImg") return "uploads/nfcForm/profileImg";
  if (fieldname === "coverImg") return "uploads/nfcForm/coverImg";

  // ✅ dynamic product images
  if (fieldname?.startsWith("productImg"))
    return "uploads/nfcForm/productImg";

  if (
    fieldname === "export_front_img" ||
    fieldname === "export_back_img"
  )
    return "uploads/bulkuploads";
  if (
    fieldname === "front" ||
    fieldname === "back"
  )
    return "uploads/ExportedDesigns";

  if (
    fieldname === "frontImage" ||
    fieldname === "backImage" ||
    fieldname === "frontLogoFile" ||
    fieldname === "backLogoFile"
  )
    return "uploads/userCardDesign";

  return "uploads/others";
};

// ============================
// 🖼️ WEBP CONVERTER MIDDLEWARE
// ============================
const convertToWebP = async (req, res, next) => {
  try {
    let allFiles = [];

    // ✅ Collect files from all multer types
    if (req.file) {
      allFiles.push(req.file);
    }

    if (Array.isArray(req.files)) {
      allFiles = allFiles.concat(req.files);
    } else if (req.files && typeof req.files === "object") {
      Object.keys(req.files).forEach((field) => {
        allFiles = allFiles.concat(req.files[field]);
      });
    }

    // ❌ No files
    if (allFiles.length === 0) {
      return next();
    }

    // ============================
    // 🔄 PROCESS ALL FILES
    // ============================
    const processedFiles = await Promise.all(
      allFiles.map(async (file) => {
        const uploadDir = getUploadDir(file.fieldname);

        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }

        const filename =
          Date.now() + "-" + Math.round(Math.random() * 1e9) + ".webp";

        const filepath = path.join(uploadDir, filename);

        await sharp(file.buffer)
          .webp({ quality: 80 })
          .toFile(filepath);

        return {
          fieldname: file.fieldname,
          filename,
          path: "/" + filepath.replace(/\\/g, "/"),
          mimetype: "image/webp",
          originalname: file.originalname,
        };
      })
    );

    // ============================
    // 🔁 NORMALIZE OUTPUT
    // ============================
    req.files = processedFiles; // ✅ ALWAYS ARRAY
    delete req.file; // optional cleanup

    next();
  } catch (err) {
    console.error("❌ WebP Conversion Error:", err);
    next(err);
  }
};

// ============================
// 🚀 EXPORT
// ============================
module.exports = {
  upload,
  convertToWebP,
};