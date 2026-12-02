const mongoose = require("mongoose");

const BannerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    // Device-specific images
    images: {
      mobile: {
        url: { type: String, required: true },
        alt: { type: String, default: "Banner Mobile" },
      },
      tablet: {
        url: { type: String, required: true },
        alt: { type: String, default: "Banner Tablet" },
      },
      desktop: {
        url: { type: String, required: true },
        alt: { type: String, default: "Banner Desktop" },
      },
    },

    link: {
      type: String,
      default: "",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Banner", BannerSchema);
