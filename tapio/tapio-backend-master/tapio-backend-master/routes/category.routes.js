const express = require("express");
const router = express.Router();
const { upload,convertToWebP } = require("../middleware/upload"); // destructure upload
const { auth, allowRoles } = require("../middleware/auth");
const {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} = require("../controllers/category.controller");

// CRUD Routes
router.post(
  "/",
  auth(true),
  upload.single("category"), // 🔥 multer
  convertToWebP,
  createCategory
);

router.get("/", auth(false),getAllCategories);
router.get("/:id",auth(false), getCategoryById);

router.put(
  "/:id",
  auth(true),
  upload.single("category"), // 🔥 multer
  convertToWebP,
  updateCategory
);

router.delete("/:id",auth(true), deleteCategory);

module.exports = router;
