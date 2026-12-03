// models/Product.model.js
const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    product_Code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
      index: true,
    },

    slug: { type: String, required: true, unique: true, lowercase: true },
    productType: {
      type: String,
      enum: ["new_arrival", "best_seller"],
      default: "new_arrival",
      index: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    description: String,

    images: [
      {
        url: String,
        alt: String,
      },
    ],

    unit: {
      type: String,
      enum: ["pcs", "g", "kg", "box", "pack"],
      required: true,
      default: "pcs",
    },
    quantity: {
      type: Number,
      required: true,
      default: 1,
    },

    // ✅ SINGLE SOURCE OF TRUTH
    currentStock: {
      type: Number,
      default: 0,
      min: 0,
    },

    price: {
      wholesale_price: { type: Number, required: true },
      customer_price: { type: Number, required: true },
    },

    customer_discount: { type: Number, default: 0 },
    wholesale_discount: { type: Number, default: 0 },

    isActive: { type: Boolean, default: true },
    is_deleted: { type: Boolean, default: false },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);
