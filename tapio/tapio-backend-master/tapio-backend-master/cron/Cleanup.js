// cleanup.js
const cron = require("node-cron");
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const CompanyProfile = require("../models/CompanyProfile.model");
const Banner = require("../models/Banner.model");
const Category = require("../models/Category.model");
const Product = require("../models/Product.model");
const Order = require("../models/Order.model");
const Cart = require("../models/Cart.model");
let isCronStarted = false;

// 🔹 Recursive delete function (only files, keep folders)
function deleteUnusedFilesRecursive(dirPath, usedFiles) {
  const items = fs.readdirSync(dirPath);

  for (const item of items) {
    const fullPath = path.join(dirPath, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      // Recurse into subfolder
      deleteUnusedFilesRecursive(fullPath, usedFiles);
    } else {
      let relativePath = path.relative(
        path.join(__dirname, "../uploads"),
        fullPath,
      );
      relativePath = relativePath.replace(/\\/g, "/"); // Normalize for Windows

      if (!usedFiles.has(relativePath) && !usedFiles.has(item)) {
        try {
          fs.unlinkSync(fullPath);
          console.log(`🗑️ Deleted file: ${fullPath}`);
        } catch (err) {
          console.error(`❌ Error deleting ${fullPath}:`, err.message);
        }
      } else {
        console.log(`✅ Keeping file: ${fullPath}`);
      }
    }
  }
}

// 🔹 Main cleanup function
// 🔹 Main cleanup function
async function cleanUnusedFiles() {
  try {
    if (mongoose.connection.readyState !== 1) {
      console.log("⏳ DB not connected. Skipping cleanup...");
      return;
    }

    console.log("🧹 Running cleanup job...");

    const usedFiles = new Set();

    // 🔹 CompanyProfile files + logo
    const companies = await CompanyProfile.find({}, { files: 1, logoUrl: 1 });
    companies.forEach((company) => {
      if (company.files && Array.isArray(company.files)) {
        company.files.forEach((file) => file && usedFiles.add(file));
      }
      if (company.logoUrl) {
        usedFiles.add(
          company.logoUrl.replace(/^\/?uploads[\\/]/, "").replace(/\\/g, "/"),
        );
      }
    });

    // 🔹 Banner image files
    const banners = await Banner.find({}, { images: 1 });
    banners.forEach((banner) => {
      ["mobile", "tablet", "desktop"].forEach((key) => {
        const url = banner.images?.[key]?.url;
        if (url) usedFiles.add(url.replace(/^\/uploads\//, ""));
      });
    });

    // 🔹 Category image files
    const categories = await Category.find({}, { image: 1 });
    categories.forEach((cat) => {
      if (cat.image && cat.image.url) {
        usedFiles.add(cat.image.url.replace(/^\/uploads\//, ""));
      }
    });

    // 🔹 Product image files
    const products = await Product.find({}, { images: 1 });
    products.forEach((prod) => {
      if (prod.images && Array.isArray(prod.images)) {
        prod.images.forEach((img) => {
          if (img.url) usedFiles.add(img.url.replace(/^\/uploads\//, ""));
        });
      }
    });

    // 🔹 Orders: User card designs + logos
    const orders = await Order.find({}, { items: 1 });
    orders.forEach((order) => {
      order.items.forEach((item) => {
        const design = item.design || {};
        const userDetails = item.userDetails || {};

        // UserCardDesign files
        ["frontImage", "backImage", "frontLogo", "backLogo"].forEach((key) => {
          if (design[key])
            usedFiles.add(design[key].replace(/^\/uploads\//, ""));
        });

        // User logo files in Orders
        if (userDetails.logo)
          usedFiles.add(userDetails.logo.replace(/^\/uploads\//, ""));
      });
    });

    // 🔹 Cart: keep UserDetails.logo + item designs
    const carts = await Cart.find({}, { UserDetails: 1, items: 1 });
    carts.forEach((cart) => {
      const userDetails = cart.UserDetails || {};

      // Keep UserDetails.logo from Cart
      if (userDetails.logo)
        usedFiles.add(userDetails.logo.replace(/^\/uploads\//, ""));

      // Keep design files from cart items
      (cart.items || []).forEach((item) => {
        const design = item.design || {};
        ["frontImage", "backImage", "frontLogo", "backLogo"].forEach((key) => {
          if (design[key])
            usedFiles.add(design[key].replace(/^\/uploads\//, ""));
        });
      });
    });

    // 🔹 Delete unused files recursively
    const uploadsDir = path.join(__dirname, "../uploads");
    if (!fs.existsSync(uploadsDir)) {
      console.log("⚠️ Uploads folder not found");
      return;
    }

    deleteUnusedFilesRecursive(uploadsDir, usedFiles);

    console.log("✅ Cleanup complete.");
  } catch (err) {
    console.error("❌ Cleanup Error:", err.message);
  }
}

// 🔹 Cron starter
function startCompanyCleanupCron() {
  if (isCronStarted) {
    console.log("⚠️ Cleanup cron already running");
    return;
  }

  isCronStarted = true;

  // Runs every hour
  cron.schedule("0 * * * *", async () => {
    await cleanUnusedFiles();
  });

  console.log("🚀 Cleanup Cron Started (Every Hour)");
}

module.exports = {
  cleanUnusedFiles,
  startCompanyCleanupCron,
};
