const express = require("express");
const router = express.Router();

const {
  upsertCompanyProfile,
  getMyCompanyProfile,
} = require("../controllers/companyProfile.controller");

const { upload, convertToWebP } = require("../middleware/upload");
const { auth, allowRoles } = require("../middleware/auth");
router.post(
  "/",
  auth(true),
  allowRoles("admin"),
  upload.single("companyProfile"),
  convertToWebP,
  upsertCompanyProfile
);

router.get("/me", auth(true), allowRoles("admin"), getMyCompanyProfile);

module.exports = router;
