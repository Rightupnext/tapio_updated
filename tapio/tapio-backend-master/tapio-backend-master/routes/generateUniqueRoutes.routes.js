const express = require("express");
const router = express.Router();
const { generateUniqueRoutes } = require("../controllers/generateUniqueRoutes.controller");
const { auth, allowRoles } = require("../middleware/auth");
router.post("/generate-route",auth(true), generateUniqueRoutes);

module.exports = router;