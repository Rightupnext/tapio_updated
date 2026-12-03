// controllers/nfcCard.controller.js

const NFCCardForm = require("../models/NFCCardForm.models");

/**
 * ✅ Create / Save NFC Card
 */

exports.saveNFCCard = async (req, res) => {
  try {
    const { route } = req.body;

    if (!route) {
      return res.status(400).json({
        success: false,
        message: "Route is required",
      });
    }

    // 🔍 Find existing card
    const existing = await NFCCardForm.findOne({ route });

    // 🖼️ IMAGE PATHS
    let profileImgPath = null;
    let coverImgPath = null;

    // 🛍️ PRODUCT IMAGE MAP
    let productImagesMap = {};

    // 🔥 HANDLE FILES (upload.any())
    if (Array.isArray(req.files)) {
      req.files.forEach((file) => {
        if (!file || !file.fieldname) return; // 🛑 safety

        const filePath = file.path.replace(/\\/g, "/");

        // ✅ Profile Image
        if (file.fieldname === "profileImg") {
          profileImgPath = filePath;
        }

        // ✅ Cover Image
        if (file.fieldname === "coverImg") {
          coverImgPath = filePath;
        }

        // ✅ Product Images (productImg_0, productImg_1...)
        if (file?.fieldname?.startsWith("productImg_")) {
          const index = file.fieldname.split("_")[1];

          console.log("🛍️ PRODUCT IMAGE FOUND:");
          console.log("Field:", file.fieldname);
          console.log("Index:", index);
          console.log("Path:", filePath);

          productImagesMap[index] = filePath;
        }
      });
    }

    // 🔧 Clean body
    const cleanBody = JSON.parse(JSON.stringify(req.body));

    // 🔁 Convert products if needed
    if (cleanBody.products && typeof cleanBody.products === "string") {
      cleanBody.products = JSON.parse(cleanBody.products);
    }

    // 🛍️ Attach product images (✅ FIXED FIELD: img)
    if (cleanBody.products) {
      cleanBody.products = cleanBody.products.map((product, index) => {
        const { existingImg, ...restProduct } = product;
        return {
          ...restProduct,
          img: productImagesMap[index] || existingImg || product.img || "",
        };
      });
    }

    const {
      removeProfileImg,
      existingProfileImg,
      removeCoverImg,
      existingCoverImg,
      ...cardPayload
    } = cleanBody;

    // 🔥 IMAGE RESOLVER
    const resolveImage = ({
      newPath,
      removeFlag,
      existingFromBody,
      existingFromDB,
    }) => {
      if (newPath) return newPath;
      if (removeFlag === "true") return "";
      if (existingFromBody) return existingFromBody;
      if (existingFromDB) return existingFromDB;
      return "";
    };

    let card;

    // =========================
    // 🔄 UPDATE
    // =========================
    if (existing) {
      const { _id, __v, createdAt, updatedAt, ...existingObj } =
        existing.toObject();
      const updatedData = {
        ...existingObj,
        ...cardPayload,

        images: {
          profileImg: resolveImage({
            newPath: profileImgPath,
            removeFlag: removeProfileImg,
            existingFromBody: existingProfileImg,
            existingFromDB: existing.images?.profileImg,
          }),

          coverImg: resolveImage({
            newPath: coverImgPath,
            removeFlag: removeCoverImg,
            existingFromBody: existingCoverImg,
            existingFromDB: existing.images?.coverImg,
          }),
        },

        userId: req.user?.id || existing.userId,
      };

      card = await NFCCardForm.findOneAndUpdate({ route }, updatedData, {
        new: true,
        runValidators: true,
      });

      return res.status(200).json({
        success: true,
        message: "NFC Card updated successfully",
        data: card,
      });
    }

    // =========================
    // 🆕 CREATE
    // =========================
    const newData = {
      ...cardPayload,

      images: {
        profileImg: profileImgPath || "",
        coverImg: coverImgPath || "",
      },

      userId: req.user?.id,
    };

    card = await NFCCardForm.create(newData);

    return res.status(201).json({
      success: true,
      message: "NFC Card created successfully",
      data: card,
    });
  } catch (err) {
    console.error("❌ NFC Save Error:", err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
/**
 * ✅ Get NFC Card by Route
 */
exports.getNFCCardByRoute = async (req, res) => {
  try {
    const { route } = req.params;

    const card = await NFCCardForm.findOne({ route });

    // ✅ Instead of 404, return null data
    if (!card) {
      return res.status(200).json({
        success: true,
        data: null,
        message:
          "Your Profile data Not found for this link. Please create your card to continue.",
      });
    }

    res.status(200).json({
      success: true,
      data: card,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
