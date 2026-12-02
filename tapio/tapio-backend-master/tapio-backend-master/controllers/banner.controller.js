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

exports.createBanner = async (req, res) => {
  try {
    const { title, description, link, isActive } = req.body;

    if (!req.files?.mobile || !req.files?.tablet || !req.files?.desktop) {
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
          url: "/" + req.files.mobile[0].path.replace(/\\/g, "/"),
          alt: "Banner Mobile",
        },
        tablet: {
          url: "/" + req.files.tablet[0].path.replace(/\\/g, "/"),
          alt: "Banner Tablet",
        },
        desktop: {
          url: "/" + req.files.desktop[0].path.replace(/\\/g, "/"),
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
    if (req.files?.mobile) {
      banner.images.mobile = {
        url: "/" + req.files.mobile[0].path.replace(/\\/g, "/"),
        alt: "Banner Mobile",
      };
    }

    if (req.files?.tablet) {
      banner.images.tablet = {
        url: "/" + req.files.tablet[0].path.replace(/\\/g, "/"),
        alt: "Banner Tablet",
      };
    }

    if (req.files?.desktop) {
      banner.images.desktop = {
        url: "/" + req.files.desktop[0].path.replace(/\\/g, "/"),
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
