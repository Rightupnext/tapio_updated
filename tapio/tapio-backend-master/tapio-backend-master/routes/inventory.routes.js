const express = require("express");
const router = express.Router();
const inventoryController = require("../controllers/inventory.controller");

router.put("/update-stock", inventoryController.updateStock);
router.get("/", inventoryController.getAllInventory);

module.exports = router;
