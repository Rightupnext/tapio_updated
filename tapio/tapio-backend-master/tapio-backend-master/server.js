// ---------------------------------------------
//  LOAD ENV
// ---------------------------------------------
require("dotenv").config();

// ---------------------------------------------
//  IMPORTS
// ---------------------------------------------
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const http = require("http");
const path = require("path");
const cookieParser = require("cookie-parser");
const { initSocket } = require("./socket");
// ---------------------------------------------
//  EXPRESS APP
// ---------------------------------------------
const app = express();
app.use(express.json());
app.use(cookieParser());
// const allowedOrigins = [
//   process.env.CLIENT_URL,
//   process.env.DEV_CLIENT_URL,
// ];
const allowedOrigins = [
  process.env.CLIENT_URL
].filter(Boolean);
app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like Postman)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS not allowed: " + origin));
      }
    },
    credentials: true,
  })
);

// ---------------------------------------------
//  HTTP SERVER + SOCKET.IO
// ---------------------------------------------
const server = http.createServer(app);

initSocket(server);

// ---------------------------------------------
//  MONGODB CONNECTION
// ---------------------------------------------
const { cleanUnusedFiles ,startCompanyCleanupCron} = require("./cron/Cleanup");
// ❗ IMPORTANT SETTINGS
mongoose.set("strictQuery", true);
mongoose.set("bufferCommands", false);

// 🔌 CONNECT DB
mongoose
  .connect(process.env.MONGO_URL, {
    serverSelectionTimeoutMS: 5000,
  })
  .then(() => {
    console.log("✅ MongoDB Connected");

    // ✅ Start cron ONLY after DB is ready
    if (process.env.NODE_ENV === "production") {
      startCompanyCleanupCron();
    } else {
      console.log("🛑 Cron disabled in development");
    }
  })
  .catch((err) => {
    console.error("❌ MongoDB Error:", err.message);
  });

// ---------------------------------------------
//  ROUTES
// ---------------------------------------------
const userRoutes = require("./routes/userRoutes");
const bannerRoutes = require("./routes/banner.routes");
const categoriesRoutes = require("./routes/category.routes");
const productsRoutes = require("./routes/products.routes");
const inventoryRoutes = require("./routes/inventory.routes");
const cartRoutes = require("./routes/cart.routes");
const razorpayRoutes = require("./routes/razorpay.routes");
const shiprocketRoutes = require("./routes/shiprocket.routes");
const reviewRoutes = require("./routes/review.routes");
const companyProfileRoutes = require("./routes/companyProfile.routes");
const orderRoutes  = require("./routes/order.routes");
const nfcDesignRoutes  = require("./routes/nfcDesign.routes");
const GenerateUniqueRoutes  = require("./routes/generateUniqueRoutes.routes");
const nfcCardFormRoutes  = require("./routes/nfcCardForm.Route");
const NfcBulkOrderRoutes  = require("./routes/NfcBulkOrder.route");
const analyticsRoutes = require("./routes/Analytics.routes");
const API_PREFIX =
  process.env.NODE_ENV === "development" ? "/dev/api/v1" : "/api/v1";
app.use(`${API_PREFIX}/users`, userRoutes);
app.use(`${API_PREFIX}/analytics`, analyticsRoutes);
app.use(`${API_PREFIX}/banner`, bannerRoutes);
app.use(`${API_PREFIX}/categories`, categoriesRoutes);
app.use(`${API_PREFIX}/products`, productsRoutes);
app.use(`${API_PREFIX}/inventory`, inventoryRoutes);
app.use(`${API_PREFIX}/my-cart`, cartRoutes);
app.use(`${API_PREFIX}/razorpay`, razorpayRoutes);
app.use(`${API_PREFIX}/shipping`, shiprocketRoutes);
app.use(`${API_PREFIX}/reviews`, reviewRoutes);
app.use(`${API_PREFIX}/company-profile`, companyProfileRoutes);
app.use(`${API_PREFIX}/orders`, orderRoutes);
app.use(`${API_PREFIX}/nfc-designs`, nfcDesignRoutes); // POWER FULL EDITOR API
app.use(`${API_PREFIX}/unique`, GenerateUniqueRoutes);
app.use(`${API_PREFIX}/nfc-card-form-editor`, nfcCardFormRoutes);
app.use(`${API_PREFIX}/nfc-bulk-orders`, NfcBulkOrderRoutes);
// Default Route
app.get("/", (req, res) => {
  res.send("🔥 POS API Server Running with Socket.IO");
});
app.get("/run-cleanup", async (req, res) => {
  try {
    await cleanUnusedFiles();
    res.send("✅ Cleanup executed manually");
  } catch (err) {
    res.status(500).send("❌ Error running cleanup");
  }
});
app.use(`${API_PREFIX}/uploads`, express.static(path.join(__dirname, "uploads")));

// ---------------------------------------------
//  START SERVER
// ---------------------------------------------
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
