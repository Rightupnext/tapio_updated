const express = require("express");
const router = express.Router();
const {
  calculateShippingRate,
} = require("../controllers/shiprocket.controller");

router.post("/calculate", calculateShippingRate);

module.exports = router;
