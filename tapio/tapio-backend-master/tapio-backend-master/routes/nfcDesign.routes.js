const express = require("express");
const router = express.Router();
const { auth } = require("../middleware/auth");
const { upload, convertToWebP } = require("../middleware/upload");

const {
  saveDesign,
  updateDesign,
  getDesignById,
  getMyDesigns,
  deleteDesign
} = require("../controllers/nfcDesign.controller");

/* CREATE OR SAVE */
// Use upload.fields() here instead of multiple .single()
router.post(
  "/save",
  auth(true),
  upload.fields([
    { name: "frontFile", maxCount: 100 },
    { name: "backFile", maxCount: 100 },
    { name: "objectFile", maxCount: 100 },
    { name: "export_front_img", maxCount: 5 },
    { name: "export_back_img", maxCount: 5 }
  ]),
  convertToWebP,
  saveDesign
);

/* UPDATE */
router.put(
  "/:id",
 auth(true),
  upload.fields([
    { name: "frontFile", maxCount: 100 },
    { name: "backFile", maxCount: 100 },
    { name: "objectFile", maxCount: 100 },
    { name: "export_front_img", maxCount: 5 },
    { name: "export_back_img", maxCount: 5 }
  ]),
  convertToWebP,
  updateDesign
);

/* GET USER DESIGNS */
router.get("/all", auth(true), getMyDesigns);

/* GET DESIGN BY ID */
router.get("/:id", auth(true), getDesignById);

/* DELETE DESIGN */
router.delete("/:id", auth(true), deleteDesign);

module.exports = router;