const express = require("express");
const router = express.Router();
const { upload, convertToWebP } = require("../middleware/upload"); // destructure upload
const controller = require("../controllers/product.controller");
const { auth } = require("../middleware/auth");
// Use upload.array for multiple images
router.post(
  "/",
  auth(true),
  upload.array("images", 5),
  convertToWebP,
  controller.createProduct
); // max 5 images
router.put(
  "/:id",
  auth(true),
  upload.array("images", 5),
  convertToWebP,
  controller.updateProduct
);

router.get("/", auth(false), controller.getProducts);
router.get("/:id", auth(false), controller.getProductById);
router.delete("/:id", auth(true), controller.deleteProduct);

module.exports = router;
