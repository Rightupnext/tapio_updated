const express = require("express");
const router = express.Router();

const { auth } = require("../middleware/auth"); 
const razorpayController = require("../controllers/razorpay.controller");

router.post("/save-order", auth(true), razorpayController.createOrder);
router.post("/create-razorpay-payment", auth(true), razorpayController.createRazorpayOrder);
router.post("/verify", auth(true), razorpayController.verifyRazorpayPayment);

// Razorpay Webhook (NO AUTH)
router.post(
  "/webhook",
  express.json({ verify: (req, res, buf) => (req.rawBody = buf) }),
  razorpayController.razorpayWebhook
);

module.exports = router;
