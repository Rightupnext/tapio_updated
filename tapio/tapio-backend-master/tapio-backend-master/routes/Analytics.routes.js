// routes/analytics.routes.js

const express = require("express");
const router = express.Router();
const { getAnalytics } = require("../controllers/Analytics.controller");
const { auth } = require("../middleware/auth");

router.get("/", auth(true), getAnalytics);

module.exports = router;