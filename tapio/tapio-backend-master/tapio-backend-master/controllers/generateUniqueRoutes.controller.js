const Order = require("../models/Order.model");
const { NFC_WORDS } = require("../utils/RandomNfcKeyWords");

// helper to format string
const formatName = (name) => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .trim();
};

exports.generateUniqueRoutes = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const base = formatName(name);

    let suggestions = [];

    // 1️⃣ base
    suggestions.push(base);

    // 2️⃣ NFC words
    NFC_WORDS.forEach((word) => {
      suggestions.push(`${base}${word}`);
      suggestions.push(`${word}${base}`);
    });

    // 3️⃣ numbers
    for (let i = 1; i <= 20; i++) {
      suggestions.push(`${base}${i}`);
    }

    suggestions = [...new Set(suggestions)];

    // 🔥 IMPORTANT CHANGE
    const existingOrders = await Order.find({
      "items.route": { $in: suggestions },
    }).select("items.route");

    // flatten all used routes
    let usedRoutes = [];

    existingOrders.forEach((order) => {
      order.items.forEach((item) => {
        if (item.route) {
          usedRoutes.push(item.route);
        }
      });
    });

    // remove duplicates
    usedRoutes = [...new Set(usedRoutes)];

    // filter available
    const availableRoutes = suggestions.filter(
      (route) => !usedRoutes.includes(route)
    );

    return res.json({
      success: true,
      routes: availableRoutes.slice(0, 10),
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};