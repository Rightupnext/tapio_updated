// models/NfcBulkOrder.model.js

const mongoose = require("mongoose");

const CardSchema = new mongoose.Schema({
  name: String,
  job: String,
  route: { type: String, index: true },
  phone: String,
  email: String,
  company: String,
  address: String,
  website: String,

  // optional extra fields
  custom: mongoose.Schema.Types.Mixed,
});

const NfcBulkOrderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    type: {
      type: String,
      enum: ["single", "bulk"],
      required: true,
    },

    qty: Number,

    // ✅ Uploaded card design images
    design: {
      frontImage: String,
      backImage: String,
    },

    // ✅ Bulk cards data
    cards: [CardSchema],

    // ✅ column mapping (optional)
    columnMapping: {
      type: Object,
      default: {},
    },

    status: {
      type: String,
      enum: ["pending", "processed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("NfcBulkOrder", NfcBulkOrderSchema);