// controllers/userController.js

const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
// ----------------------------
// REGISTER USER
// ----------------------------
exports.registerUser = async (req, res) => {
  try {
    const { name, phone, email, password, role, assignedTables } = req.body;
    const normalizedEmail =
      typeof email === "string" ? email.trim().toLowerCase() : "";

    if (!normalizedEmail || !password) {
      return res
        .status(400)
        .json({ error: "Email and password are required" });
    }

    // Check existing user (case-insensitive)
    const escapedEmail = normalizedEmail.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&",
    );
    const exists = await User.findOne({
      email: { $regex: `^${escapedEmail}$`, $options: "i" },
    });
    if (exists) return res.status(400).json({ error: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: typeof name === "string" ? name.trim() : name,
      phone,
      email: normalizedEmail,
      role,
      assignedTables: assignedTables || [],
      passwordHash: hashed,
    });

    res.status(201).json({ message: "User created", user });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};

// ----------------------------
// LOGIN USER
// ----------------------------
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail =
      typeof email === "string" ? email.trim().toLowerCase() : "";

    if (!normalizedEmail || !password) {
      return res
        .status(400)
        .json({ error: "Email and password are required" });
    }

    let user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      const escapedEmail = normalizedEmail.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&",
      );
      user = await User.findOne({
        email: { $regex: `^${escapedEmail}$`, $options: "i" },
      });
    }
    if (!user || !user.passwordHash) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    if (user.status === "Disabled") {
      return res.status(403).json({
        error: "Your account has been disabled. Please contact admin.",
      });
    }

    // 🔹 Always set logout = false on login
    user.logout = true;
    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true in prod
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      message: `Welcome back, ${user.name}!`,
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status || "Active",
        logout: user.logout,
        meta: user.meta,
        walletBalance: user.walletBalance,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.logoutUser = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    // Logout → always set logout = true
    await User.findByIdAndUpdate(req.user.id, { logout: false });

    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });

    return res.json({ message: "Logged out successfully", logout: false });
  } catch (err) {
    console.error("Logout error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// ----------------------------
// GET ALL USERS (ADMIN ONLY)
// ----------------------------
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-passwordHash")
      .sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// ----------------------------
// GET ONE USER
// ----------------------------
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// ----------------------------
// UPDATE USER
// ----------------------------
exports.updateUser = async (req, res) => {
  try {
    const { name, phone, role, status } = req.body;
    const updateFields = {};
    if (name !== undefined) updateFields.name = name;
    if (phone !== undefined) updateFields.phone = phone;
    if (role !== undefined) updateFields.role = role;
    if (status !== undefined) {
      if (status === "Disabled" && req.user?.id === req.params.userId) {
        return res
          .status(400)
          .json({ error: "You cannot disable your own account" });
      }
      updateFields.status = status;
      if (status === "Disabled") {
        updateFields.logout = false;
      }
    }

    if (Object.keys(updateFields).length === 0) {
      return res.status(400).json({ error: "No valid update fields provided" });
    }

    const updated = await User.findByIdAndUpdate(
      req.params.userId,
      { $set: updateFields },
      { new: true, runValidators: true },
    ).select("-passwordHash");

    if (!updated) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({ message: "User updated", updated });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// ----------------------------
// DELETE USER
// ----------------------------
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.userId);
    res.json({ message: "User removed" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
exports.getMe = async (req, res) => {
  try {
    // console.log("req.user:", req.user);

    if (!req.user?.id) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    // Check if ID is a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.user.id)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    const user = await User.findById(req.user.id).select("-passwordHash");

    console.log("user from DB:", user);

    if (!user) return res.status(404).json({ error: "User not found" });

    if (user.status === "Disabled") {
      res.clearCookie("token", {
        httpOnly: true,
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        secure: process.env.NODE_ENV === "production",
      });
      return res.status(403).json({ error: "Account is disabled" });
    }

    // 👇 Explicitly show logout in response
    return res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status || "Active",
        walletBalance: user.walletBalance,
        logout: user.logout, // 👈 Added clearly
        meta: user.meta,
        assignedPackages: user.assignedPackages,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    console.error("getMe error:", err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
};
