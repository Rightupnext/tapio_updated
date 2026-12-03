const Banner = require("../models/Banner.model");
const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

// Helper to process image and convert to WebP
const processImage = async (file) => {
  const uploadDir = "uploads/banner";
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const filename = Date.now() + "-" + Math.round(Math.random() * 1e9) + ".webp";
  const filepath = path.join(uploadDir, filename);

  await sharp(file.path)
    .resize(1920, 1080, { fit: "inside" })
    .webp({ quality: 80 })
    .toFile(filepath);

  fs.unlinkSync(file.path); // remove original
  return "/" + filepath.replace(/\\/g, "/");
};

const getUploadedFilePath = (files, fieldname) => {
  if (!files) return null;
  const file = Array.isArray(files)
    ? files.find((f) => f.fieldname === fieldname)
    : files[fieldname]?.[0];
  if (!file?.path) return null;
  const normalized = file.path.replace(/\\/g, "/");
  return normalized.startsWith("/") ? normalized : `/${normalized}`;
};

exports.createBanner = async (req, res) => {
  try {
    const { title, description, link, isActive } = req.body;

    const mobileUrl = getUploadedFilePath(req.files, "mobile");
    const tabletUrl = getUploadedFilePath(req.files, "tablet");
    const desktopUrl = getUploadedFilePath(req.files, "desktop");

    if (!mobileUrl || !tabletUrl || !desktopUrl) {
      return res
        .status(400)
        .json({ success: false, message: "All three images are required" });
    }

    const banner = await Banner.create({
      title,
      description,
      link,
      isActive: isActive ?? true,
      images: {
        mobile: {
          url: mobileUrl,
          alt: "Banner Mobile",
        },
        tablet: {
          url: tabletUrl,
          alt: "Banner Tablet",
        },
        desktop: {
          url: desktopUrl,
          alt: "Banner Desktop",
        },
      },
      createdBy: req.user?._id,
    });

    res.status(201).json({ success: true, data: banner });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getBanners = async (req, res) => {
  try {
    const banners = await Banner.find().sort({ createdAt: -1 });
    res.json({ success: true, count: banners.length, data: banners });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getBannerById = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner)
      return res
        .status(404)
        .json({ success: false, message: "Banner not found" });
    res.json({ success: true, data: banner });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateBanner = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner) {
      return res
        .status(404)
        .json({ success: false, message: "Banner not found" });
    }

    // update text fields
    banner.title = req.body.title ?? banner.title;
    banner.description = req.body.description ?? banner.description;
    banner.link = req.body.link ?? banner.link;
    banner.isActive = req.body.isActive ?? banner.isActive;

    // 🔥 ONLY replace image if NEW file uploaded
    const mobileUrl = getUploadedFilePath(req.files, "mobile");
    if (mobileUrl) {
      banner.images.mobile = {
        url: mobileUrl,
        alt: "Banner Mobile",
      };
    }

    const tabletUrl = getUploadedFilePath(req.files, "tablet");
    if (tabletUrl) {
      banner.images.tablet = {
        url: tabletUrl,
        alt: "Banner Tablet",
      };
    }

    const desktopUrl = getUploadedFilePath(req.files, "desktop");
    if (desktopUrl) {
      banner.images.desktop = {
        url: desktopUrl,
        alt: "Banner Desktop",
      };
    }

    await banner.save();

    res.json({ success: true, data: banner });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteBanner = async (req, res) => {
  try {
    const banner = await Banner.findByIdAndDelete(req.params.id);
    if (!banner)
      return res
        .status(404)
        .json({ success: false, message: "Banner not found" });
    res.json({ success: true, message: "Banner deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
