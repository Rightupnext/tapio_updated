const NfcBulkOrder = require("../models/NfcBulkOrder.model");
const User = require("../models/user");

// ==================== BULK UPLOAD ====================
exports.bulkUploadController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { type, qty } = req.body;

    let cards = [];
    let columnMapping = {};

    try {
      if (req.body.cards) cards = JSON.parse(req.body.cards);
      if (req.body.columnMapping) columnMapping = JSON.parse(req.body.columnMapping);
    } catch (err) {
      return res.status(400).json({ message: "Invalid JSON format" });
    }

    const files = req.files || [];
    let frontImage = null, backImage = null;

    files.forEach((file) => {
      if (file.fieldname === "front") frontImage = file.path;
      if (file.fieldname === "back") backImage = file.path;
    });

    if (!frontImage || !backImage) {
      return res.status(400).json({ message: "Front & Back images required" });
    }

    if (type === "bulk" && cards.length === 0) {
      return res.status(400).json({ message: "Bulk data missing" });
    }

    // Add QR URLs
    cards = cards.map(card => ({ ...card, qrUrl: `https://tapio.cards/${card.route}` }));

    // Create order
    const order = await NfcBulkOrder.create({
      user: userId,
      type,
      qty,
      design: { frontImage, backImage },
      cards,
      columnMapping,
    });

    return res.status(201).json({
      success: true,
      message: "Bulk upload saved successfully",
      order,
    });

  } catch (err) {
    console.error("❌ Bulk Upload Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// ==================== GET ALL BULK ORDERS FOR LOGGED-IN USER ====================
exports.getAllBulkOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await NfcBulkOrder.find({ user: userId })
      .populate("user", "name phone email") // only select these fields
      .sort({ createdAt: -1 });

    const result = orders.map(o => ({
      id: o._id,
      user: o.user, // contains only name, phone, email
      type: o.type,
      qty: o.qty,
      status: o.status,
      createdAt: o.createdAt
    }));

    res.status(200).json({ success: true, orders: result });
  } catch (err) {
    console.error("❌ Get All Bulk Orders Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// ==================== GET BULK ORDER BY ID ====================
exports.getBulkOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const order = await NfcBulkOrder.findOne({ _id: id, user: userId })
      .populate("user", "name phone email");

    if (!order) return res.status(404).json({ message: "Bulk order not found" });

    res.status(200).json({ success: true, order });
  } catch (err) {
    console.error("❌ Get Bulk Order By ID Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
};