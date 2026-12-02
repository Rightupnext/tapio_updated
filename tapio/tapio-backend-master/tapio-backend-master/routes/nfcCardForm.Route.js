// routes/nfcCard.routes.js

const express = require("express");
const router = express.Router();
const {
  saveNFCCard,
  getNFCCardByRoute,
} = require("../controllers/nfcCardForm.controller");
const { auth } = require("../middleware/auth");
const { upload, convertToWebP } = require("../middleware/upload");
router.post(
  "/create",
  auth(true),
   upload.any(),
  convertToWebP,
  saveNFCCard,
);

router.get("/:route", auth(true), getNFCCardByRoute);

module.exports = router;
