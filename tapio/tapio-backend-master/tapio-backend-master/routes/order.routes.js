// routes/order.routes.js

const express = require("express");
const router = express.Router();
const {auth} = require("../middleware/auth");
const {
  getAllOrders,
  getMyOrders,
  updateOrderStatus
} = require("../controllers/order.controller");


router.get("/", getAllOrders);

router.get("/my-orders", auth(true), getMyOrders);
router.put("/update-order-status/:id", auth(true), updateOrderStatus);

module.exports = router;
