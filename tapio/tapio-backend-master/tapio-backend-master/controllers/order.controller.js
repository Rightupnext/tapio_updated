// controllers/order.controller.js

const Order = require("../models/Order.model");
const { getIO } = require("../socket");


exports.getAllOrders = async (req, res) => {
  try {

    const orders = await Order.find()
      .populate("user", "name email")
        .populate("items.product", "name price images product_Code category")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await Order.find({ user: userId })
       .populate("items.product", "name price unit images product_Code category")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id: orderId } = req.params;
    const { orderStatus, payment } = req.body;
    console.log("payment",payment)

    // Fetch existing order first
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Update orderStatus if provided
    if (orderStatus) {
      order.orderStatus = orderStatus;
    } 
    // Else if payment status is provided
    else if (payment && payment.status) {
      order.payment.status = payment.status;
    }

    // Save the updated order
    await order.save();

    // 🔥 Emit using socket
    const io = getIO();
    io.emit("order:statusUpdated", {
      orderId: order._id,
      orderStatus: order.orderStatus,
      paymentStatus: order.payment.status,
    });

    return res.json({
      success: true,
      order,
      message: `Order ${order.orderNumber} updated successfully`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating order" });
  }
};