const mongoose = require("mongoose");

const CompanyProfileSchema = new mongoose.Schema(
  {
    companyName: String,
    brandName: String,
    gstin: String,
    pan: String,

    companyEmail: String,
    companyPhone: String,
    registeredAddress: String,

    pickupLocationName: String,
    pickupContactName: String,
    pickupPhone: String,
    pickupEmail: String,
    pickupAddress: String,
    pickupCity: String,
    pickupState: String,
    pickupPinCode: String,
    pickupCountry: { type: String, default: "IN" },

    logoUrl: String,

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("CompanyProfile", CompanyProfileSchema);
