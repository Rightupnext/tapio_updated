const express = require("express");
const router = express.Router();
const { upload,convertToWebP } = require("../middleware/upload"); // destructure upload
const bannerController = require("../controllers/banner.controller");
const { auth, allowRoles } = require("../middleware/auth");
// Upload three images with different field names
const uploadFields = upload.fields([
  { name: "mobile", maxCount: 1 },
  { name: "tablet", maxCount: 1 },
  { name: "desktop", maxCount: 1 },
]);

router.post("/",auth(true), uploadFields,convertToWebP, bannerController.createBanner);
router.get("/",auth(false), bannerController.getBanners);
router.get("/:id",auth(false), bannerController.getBannerById);
router.put("/:id",auth(true), uploadFields,convertToWebP, bannerController.updateBanner);
router.delete("/:id",auth(true), bannerController.deleteBanner);

module.exports = router;
