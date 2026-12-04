const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, index: true, sparse: true },
  phone: { type: String, index: true },
  passwordHash: String,
  role: {
    type: String,
    enum: ["admin", "wholesale", "customer"],
    default: "customer",
  },
  status: {
    type: String,
    enum: ["Active", "Disabled"],
    default: "Active",
  },
  logout: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("User", UserSchema);
