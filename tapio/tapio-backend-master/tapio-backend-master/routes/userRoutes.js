// routes/userRoutes.js

const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  getMe,
  logoutUser,
} = require("../controllers/userController");

const { auth, allowRoles } = require("../middleware/auth");
router.get("/data/me", auth(false), getMe);
// PUBLIC ROUTES
router.post("/register",auth(false), registerUser);
router.post("/login",auth(false), loginUser);
router.post("/logout", auth(false), logoutUser);

// PROTECTED ROUTES
router.get("/", auth(true), allowRoles("admin"), getUsers);
router.get("/:userId", auth(true), getUserById);

router.put("/:userId", auth(true), allowRoles("admin"), updateUser);
router.delete("/:userId", auth(true), allowRoles("admin"), deleteUser);

module.exports = router;
