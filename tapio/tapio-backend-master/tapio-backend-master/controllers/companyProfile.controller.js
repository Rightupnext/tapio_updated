const mongoose = require("mongoose");
const CompanyProfile = require("../models/CompanyProfile.model");

exports.upsertCompanyProfile = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const createdBy = new mongoose.Types.ObjectId(userId);

    // ✅ FIXED IMAGE LOGIC
    let logoUrl = null;

    if (req.files && req.files.length > 0) {
      const file = req.files.find(
        (f) => f.fieldname === "companyProfile"
      );
      if (file) {
        logoUrl = file.path;
      }
    }

    const payload = {
      companyName: req.body.companyName,
      brandName: req.body.brandName,
      gstin: req.body.gstin,
      pan: req.body.pan,
      companyEmail: req.body.companyEmail,
      companyPhone: req.body.companyPhone,
      registeredAddress: req.body.registeredAddress,

      pickupLocationName: req.body.pickupLocationName,
      pickupContactName: req.body.pickupContactName,
      pickupPhone: req.body.pickupPhone,
      pickupEmail: req.body.pickupEmail,
      pickupAddress: req.body.pickupAddress,
      pickupCity: req.body.pickupCity,
      pickupState: req.body.pickupState,
      pickupPinCode: req.body.pickupPinCode,
      pickupCountry: req.body.pickupCountry || "IN",

      ...(logoUrl && { logoUrl }),
      updatedBy: createdBy,
    };

    const companyProfile = await CompanyProfile.findOneAndUpdate(
      { createdBy },
      {
        $set: payload,
        $setOnInsert: { createdBy },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Company profile saved successfully",
      data: companyProfile,
    });
  } catch (error) {
    console.error("Company Profile Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


/**
 * ---------------------------------------
 * GET My Company Profile
 * GET /company-profile/me
 * ---------------------------------------
 */
exports.getMyCompanyProfile = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const createdBy = new mongoose.Types.ObjectId(userId);

    // ✅ Find profile
    let companyProfile = await CompanyProfile.findOne({
      createdBy,
    }).populate("createdBy", "name email phone");

    // ✅ Auto-create empty profile (UX friendly)
    if (!companyProfile) {
      companyProfile = await CompanyProfile.create({
        createdBy,
      });

      companyProfile = await CompanyProfile.findById(
        companyProfile._id
      ).populate("createdBy", "name email phone");
    }

    return res.status(200).json({
      success: true,
      data: companyProfile,
    });
  } catch (error) {
    console.error("Company Profile Fetch Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
