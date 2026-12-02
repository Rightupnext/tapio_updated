const express = require("express");
const router = express.Router();
const { upload, convertToWebP } = require("../middleware/upload"); // destructure upload
const {bulkUploadController,getAllBulkOrders,getBulkOrderById} = require("../controllers/NfcBulkOrder.controller");
const { auth } = require("../middleware/auth");


router.post(
  "/bulk-upload",
  auth(true),
  upload.fields([
    { name: "front", maxCount: 1 },
    { name: "back", maxCount: 1 },
  ]),
  convertToWebP,
  bulkUploadController
);
router.get("/", auth(true), getAllBulkOrders);

// GET: Specific bulk order by ID (full details)
router.get("/:id", auth(true), getBulkOrderById);
module.exports = router;