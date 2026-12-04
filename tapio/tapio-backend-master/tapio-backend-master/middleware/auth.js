const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/user");

exports.auth = (required = true) => {
  return async (req, res, next) => {
    try {
      let token = null;

      // ✅ 1. Bearer token
      if (req.headers.authorization?.startsWith("Bearer ")) {
        token = req.headers.authorization.split(" ")[1];
      }

      // ✅ 2. Cookie token
      if (!token && req.cookies?.token) {
        token = req.cookies.token;
      }

      // ✅ ❗ NO TOKEN
      if (!token) {
        if (required) {
          return res.status(401).json({ error: "Not logged in" });
        } else {
          req.user = { role: "customer" }; // default public role
          return next();
        }
      }

      // ✅ VERIFY TOKEN
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (
        mongoose.connection.readyState === 1 &&
        mongoose.Types.ObjectId.isValid(decoded.id)
      ) {
        const dbUser = await User.findById(decoded.id)
          .select("status role")
          .lean();
        if (dbUser?.status === "Disabled") {
          res.clearCookie?.("token", {
            httpOnly: true,
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            secure: process.env.NODE_ENV === "production",
          });
          if (required) {
            return res.status(403).json({ error: "Account is disabled" });
          } else {
            req.user = { role: "customer" };
            return next();
          }
        }
      }

      req.user = {
        id: decoded.id,
        role: decoded.role || "customer",
      };

      next();
    } catch (err) {
      console.error("auth middleware error:", err);

      if (required) {
        return res.status(401).json({ error: "Invalid or expired token" });
      } else {
        req.user = { role: "customer" }; // fallback
        next();
      }
    }
  };
};

exports.allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user?.role))
      return res.status(403).json({ error: "Permission denied" });
    next();
  };
};
exports.optionalAuth = async (req, res, next) => {
  try {
    let token = null;

    if (req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token && req.cookies?.token) {
      token = req.cookies.token;
    }

    // ✅ NO TOKEN → PUBLIC USER
    if (!token) {
      req.user = null;
      return next();
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (
      mongoose.connection.readyState === 1 &&
      mongoose.Types.ObjectId.isValid(decoded.id)
    ) {
      const dbUser = await User.findById(decoded.id).select("status").lean();
      if (dbUser?.status === "Disabled") {
        req.user = null;
        return next();
      }
    }
    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (err) {
    // ❌ Invalid token → still allow public access
    req.user = null;
    next();
  }
};
