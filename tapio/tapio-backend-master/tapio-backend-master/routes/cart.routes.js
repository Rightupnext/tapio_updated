const express = require("express");
const router = express.Router();
const { upload, convertToWebP } = require("../middleware/upload"); // destructure upload

const cartController = require("../controllers/cart.controller");
const { auth } = require("../middleware/auth");

// Add to cart
router.post(
  "/add",
  auth(true),
  upload.fields([
  { name: "logo", maxCount: 1 },
  { name: "frontImage", maxCount: 1 },
  { name: "backImage", maxCount: 1 },
  { name: "backLogoFile", maxCount: 1 },
]),
  convertToWebP,
  cartController.addToCart,
);

// Get cart
router.get("/", auth(true),cartController.getCart);

// Update quantity
router.put("/update",auth(true),upload.fields([
  { name: "logo", maxCount: 1 },
  { name: "frontImage", maxCount: 1 },
  { name: "backImage", maxCount: 1 },
  { name: "backLogoFile", maxCount: 1 },
]), convertToWebP, cartController.updateCartItem);

// Remove item
router.delete("/remove/:productId", auth(true), cartController.removeFromCart);

module.exports = router;
