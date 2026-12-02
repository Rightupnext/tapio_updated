const Inventory = require("../models/Inventory.model");
const Product = require("../models/Product.model");

/**
 * ✅ UPDATE STOCK (ADD / REDUCE)
 */
exports.updateStock = async (req, res) => {
  try {
    const { product, type, quantity, note } = req.body;

    // 🔒 Validation
    if (!product || !["ADD", "REDUCE"].includes(type) || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid input",
      });
    }

    // 🔍 Check product exists
    const productDoc = await Product.findById(product);
    if (!productDoc) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // 🔁 Get or create inventory
    let inventory = await Inventory.findOne({ product });

    if (!inventory) {
      inventory = new Inventory({
        product,
        quantity: 0,
        performedBy: req.user?._id,
      });
    }

    let newQuantity = inventory.quantity;

    // ➕ ADD STOCK
    if (type === "ADD") {
      newQuantity += quantity;
    }

    // ➖ REDUCE STOCK
    if (type === "REDUCE") {
      if (inventory.quantity < quantity) {
        return res.status(400).json({
          success: false,
          message: "Insufficient stock",
        });
      }
      newQuantity -= quantity;
    }

    // 🔄 Sync both Inventory + Product (IMPORTANT FIX)
    inventory.quantity = newQuantity;
    inventory.note = note;
    inventory.performedBy = req.user?._id;

    await Promise.all([
      inventory.save(),
      Product.findByIdAndUpdate(product, {
        currentStock: newQuantity,
      }),
    ]);

    res.json({
      success: true,
      message: `Stock ${type === "ADD" ? "added" : "reduced"} successfully`,
      data: {
        product,
        updatedStock: newQuantity,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * ✅ GET ALL INVENTORY (WITH AUTO STOCK FIX)
 */
exports.getAllInventory = async (req, res) => {
  try {
    const inventory = await Inventory.aggregate([
      {
        $lookup: {
          from: "products",
          localField: "product",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },

      // ❌ Remove deleted products
      {
        $match: {
          "product.is_deleted": false,
        },
      },

      {
        $lookup: {
          from: "users",
          localField: "performedBy",
          foreignField: "_id",
          as: "performedBy",
        },
      },
      { $unwind: { path: "$performedBy", preserveNullAndEmptyArrays: true } },

      { $sort: { updatedAt: -1 } },

      {
        $project: {
          quantity: 1,
          note: 1,
          createdAt: 1,
          updatedAt: 1,
          "product._id": 1,
          "product.name": 1,
          "product.product_Code": 1,
          "product.currentStock": 1,
          "performedBy.name": 1,
          "performedBy.email": 1,
        },
      },
    ]);

    res.status(200).json({
      success: true,
      count: inventory.length,
      data: inventory,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * ✅ ONE-TIME SYNC (FIX OLD DATA ISSUE)
 */
exports.syncAllStock = async (req, res) => {
  try {
    const inventories = await Inventory.find();

    for (let inv of inventories) {
      await Product.findByIdAndUpdate(inv.product, {
        currentStock: inv.quantity,
      });
    }

    res.json({
      success: true,
      message: "All product stock synced successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};