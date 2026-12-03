const crypto = require("crypto");
const razorpay = require("../config/razorpay");
const Order = require("../models/Order.model");
const Cart = require("../models/Cart.model");
const Product = require("../models/Product.model");
const Inventory = require("../models/Inventory.model");

const sendControllerError = (res, context, err, fallback) => {
  console.error(`${context}:`, err);
  const razorpayDesc = err?.error?.description;
  const isAccessDenied =
    err?.statusCode === 400 &&
    typeof razorpayDesc === "string" &&
    razorpayDesc.toLowerCase().includes("access denied");
  const status =
    err?.statusCode === 401 || isAccessDenied ? 502 : err?.statusCode || 500;
  const message =
    err?.statusCode === 401
      ? "Razorpay authentication failed. Check RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in backend .env."
      : isAccessDenied
        ? "Razorpay rejected order creation (Access Denied). Check that your Razorpay key is activated or use valid Razorpay test keys in development."
        : razorpayDesc || err?.message || fallback;
  res.status(status).json({ message });
};

/**
 * 🔹 Reduce Inventory (SAFE)
 */
async function reduceInventory(items) {
  for (const item of items) {
    const qty = Number(item.quantity);

    const updated = await Product.findOneAndUpdate(
      { _id: item.product, currentStock: { $gte: qty } },
      { $inc: { currentStock: -qty } },
      { new: true },
    );

    if (!updated) {
      console.log("Stock not sufficient:", item.product);
      continue;
    }

    // Update inventory collection
    await Inventory.findOneAndUpdate(
      { product: item.product },
      {
        $inc: { quantity: -qty },
        note: "Order placed",
      },
      { new: true },
    );

    console.log("Inventory reduced for:", updated.name);
  }
}

/**
 * 1️⃣ CREATE APP ORDER (FROM CART)
 * - Builds items from cart
 * - Calculates role-based pricing
 * - Does NOT require product payload
 */
exports.createOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;

    const role = userRole === "wholesale" ? "wholesale" : "customer";
    const { paymentMethod, shippingAddress } = req.body;
    const method = paymentMethod.toUpperCase();
    const cart = await Cart.findOne({ user: userId }).populate("items.product");
    if (!cart || cart.items.length === 0)
      return res.status(400).json({ message: "Cart is empty" });

    let subTotal = 0;

    const items = cart.items.map((item) => {
      const product = item.product;
      if (!product) {
        const err = new Error("One or more products in your cart no longer exist");
        err.statusCode = 404;
        throw err;
      }

      const basePrice =
        role === "wholesale"
          ? product.price.wholesale_price
          : product.price.customer_price;

      const discount =
        role === "wholesale"
          ? product.wholesale_discount
          : product.customer_discount;

      const finalPrice = basePrice - (basePrice * discount) / 100;
      const itemTotal = finalPrice * item.quantity;
      subTotal += itemTotal;

      return {
        product: product._id,
        name: product.name,
        unit: product.unit,
        quantity: item.quantity,
        price: {
          basePrice,
          discount,
          finalPrice,
        },
        subtotal: itemTotal,
        // 🔥 Add this
        design: item.design,
        userDetails: cart.UserDetails,
        qrUrl: cart.qrUrl, // 🔥 FIX
        route: cart.route, // 🔥 FIX
      };
    });

    const shippingCharge = subTotal > 500 ? 0 : 40;
    const grandTotal = subTotal + shippingCharge;

    const order = await Order.create({
      orderNumber: `ORD-${Date.now()}`,
      user: userId,
      role,
      items,
      pricing: {
        subTotal,
        shippingCharge,
        tax: 0,
        grandTotal,
      },
      payment: {
        method: method,
        status: "pending",
        razorpay: {
          orderId: null,
          paymentId: null,
          signature: null,
        },
      },
      shippingAddress,
      orderStatus: "created",
    });

    // COD → reduce inventory immediately
    if (paymentMethod === "COD") {
      await reduceInventory(items);
      order.orderStatus = "confirmed";
      await order.save();
    }

    // Clear cart
    // await Cart.deleteOne({ user: userId });

    res.status(201).json({
      success: true,
      orderId: order._id,
      orderNumber: order.orderNumber,
      amount: grandTotal,
      paymentMethod,
    });
  } catch (err) {
    sendControllerError(res, "Create order error", err, "Failed to create order");
  }
};

/**
 * 2️⃣ CREATE RAZORPAY ORDER
 */
exports.createRazorpayOrder = async (req, res) => {
  try {
    const { orderId } = req.body;
    console.log("Creating Razorpay order for App Order ID:", orderId);

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.payment.status === "paid")
      return res.status(400).json({ message: "Order already paid" });

    const amountInPaise = Math.round((order.pricing?.grandTotal || 0) * 100);
    if (!amountInPaise || amountInPaise < 100) {
      return res
        .status(400)
        .json({ message: "Order amount must be at least ₹1 for Razorpay" });
    }

    const razorpayOrder = await razorpay.orders.create({
      amount: amountInPaise, // paise
      currency: "INR",
      receipt: order.orderNumber,
      notes: {
        appOrderId: order._id.toString(),
      },
    });

    order.payment.razorpay.orderId = razorpayOrder.id;
    await order.save();

    res.json({
      success: true,
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: "INR",
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    sendControllerError(
      res,
      "Razorpay order creation error",
      err,
      "Failed to create Razorpay order",
    );
  }
};

/**
 * 3️⃣ VERIFY RAZORPAY PAYMENT (FRONTEND CALLBACK)
 */
exports.verifyRazorpayPayment = async (req, res) => {
  try {
    const {
      orderId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;
    const userId = req.user.id;
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.payment.status === "paid")
      return res.status(400).json({ message: "Order already paid" });

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature)
      return res.status(400).json({ message: "Invalid payment signature" });

    // Reduce inventory ONLY ONCE
    await reduceInventory(order.items);

    order.payment.status = "paid";
    order.payment.razorpay.paymentId = razorpay_payment_id;
    order.payment.razorpay.signature = razorpay_signature;
    order.orderStatus = "confirmed";
    await Cart.deleteOne({ user: userId });
    await order.save();

    res.json({
      success: true,
      message: "Payment verified",
      order,
    });
  } catch (err) {
    sendControllerError(res, "Razorpay verify error", err, "Payment verification failed");
  }
};

/**
 * 4️⃣ RAZORPAY WEBHOOK (FAILSAFE)
 */
exports.razorpayWebhook = async (req, res) => {
  try {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(JSON.stringify(req.body))
      .digest("hex");

    if (expectedSignature !== req.headers["x-razorpay-signature"])
      return res.status(400).json({ message: "Invalid webhook signature" });

    const event = req.body.event;

    if (event === "payment.captured") {
      const payment = req.body.payload.payment.entity;

      const order = await Order.findOne({
        "payment.razorpay.orderId": payment.order_id,
      });

      if (order && order.payment.status !== "paid") {
        await reduceInventory(order.items);

        order.payment.status = "paid";
        order.payment.razorpay.paymentId = payment.id;
        order.orderStatus = "confirmed";
        await order.save();
      }
    }

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
