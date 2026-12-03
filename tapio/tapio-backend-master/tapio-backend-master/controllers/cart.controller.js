const Cart = require("../models/Cart.model");
const Product = require("../models/Product.model");
const Inventory = require("../models/Inventory.model");

// 🔥 PRICE CALCULATION
const calculatePriceByRole = (product, role) => {
  const wholesalePrice = product.price?.wholesale_price || 0;
  const customerPrice = product.price?.customer_price || 0;

  const wholesaleDiscount = product.wholesale_discount || 0;
  const customerDiscount = product.customer_discount || 0;

  let basePrice = 0;
  let discount = 0;

  if (role === "wholesale") {
    basePrice = wholesalePrice;
    discount = wholesaleDiscount;
  } else {
    basePrice = customerPrice;
    discount = customerDiscount;
  }

  const finalPrice = basePrice - (basePrice * discount) / 100;

  return {
    role,
    basePrice,
    discount,
    finalPrice,
  };
};

// 🔥 COMMON FILE HELPER (VERY IMPORTANT)
const getFile = (req, name) => {
  // ✅ NEW: array format (your convertToWebP)
  if (Array.isArray(req.files)) {
    const file = req.files.find((f) => f.fieldname === name);
    return file ? file.path : null;
  }

  // ✅ OLD: multer fields format
  if (req.files?.[name]?.[0]?.path) {
    return req.files[name][0].path;
  }

  // ✅ SINGLE FILE
  if (req.file?.fieldname === name) {
    return req.file.path;
  }

  return null;
};

// 🔥 PARSE USER DETAILS (multipart fix)
const parseUserDetails = (body) => {
  if (body.userDetails) {
    try {
      return JSON.parse(body.userDetails);
    } catch {
      return body.userDetails;
    }
  }

  return {
    name: body["userDetails[name]"],
    phone: body["userDetails[phone]"],
    designation: body["userDetails[designation]"],
    company: body["userDetails[company]"],
    email: body["userDetails[email]"],
  };
};

// 🔥 FORMAT ROUTE
const formatRoute = (route) => {
  if (!route) return "";

  return route
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
};

/**
 * ➕ ADD TO CART
 */
exports.addToCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const { productId, quantity, route } = req.body;
    const qty = Math.max(1, Number(quantity) || 1);

    const userDetails = parseUserDetails(req.body);

    const designData = req.body.data
      ? typeof req.body.data === "string"
        ? JSON.parse(req.body.data)
        : req.body.data
      : {};

    // ✅ FILES
    const logo = getFile(req, "logo");
    const frontImage = getFile(req, "frontImage");
    const backImage = getFile(req, "backImage");
    const frontLogo = getFile(req, "frontLogoFile");
    const backLogo = getFile(req, "backLogoFile");

    const finalUserDetails = {
      ...userDetails,
      ...(logo && { logo }),
    };

    const finalDesign = {
      ...designData,
      frontImage,
      backImage,
      frontLogo,
      backLogo,
    };

    // ✅ PRODUCT CHECK
    const product = await Product.findOne({
      _id: productId,
      isActive: true,
      is_deleted: false,
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const inventory = await Inventory.findOne({ product: productId });

    if (!inventory || qty > inventory.quantity) {
      return res.status(400).json({
        message: "Requested quantity exceeds stock",
      });
    }

    let cart = await Cart.findOne({ user: userId });

    const BASE_URL =
      process.env.CLIENT_URL?.replace(/\/$/, "") + "/" ||
      "https://tapio.cards/";

    const formattedRoute = formatRoute(route);

    const finalQrUrl = formattedRoute
      ? `${BASE_URL}${formattedRoute}`
      : BASE_URL;

    let isUpdatedExisting = false;

    if (!cart) {
      cart = new Cart({
        user: userId,
        UserDetails: finalUserDetails,
        qrUrl: finalQrUrl,
        route: formattedRoute,
        items: [
          {
            product: productId,
            quantity: qty,
            design: finalDesign,
          },
        ],
      });
    } else {
      const exists = cart.items.find(
        (i) => i.product && i.product.toString() === productId
      );

      if (exists) {
        isUpdatedExisting = true;
        const hasCustomPayload = Boolean(
          req.body.data ||
            logo ||
            frontImage ||
            backImage ||
            frontLogo ||
            backLogo ||
            formattedRoute
        );

        if (hasCustomPayload) {
          exists.quantity = qty;
          exists.design = finalDesign;
        } else {
          const nextQty = (Number(exists.quantity) || 0) + qty;
          if (nextQty > inventory.quantity) {
            return res.status(400).json({
              message: "Requested quantity exceeds stock",
            });
          }
          exists.quantity = nextQty;
        }
      } else {
        cart.items.push({
          product: productId,
          quantity: qty,
          design: finalDesign,
        });
      }

      cart.UserDetails = {
        ...cart.UserDetails,
        ...finalUserDetails,
      };

      if (formattedRoute) {
        cart.qrUrl = finalQrUrl;
        cart.route = formattedRoute;
      }
    }

    await cart.save();

    res.status(isUpdatedExisting ? 200 : 201).json({
      success: true,
      message: isUpdatedExisting ? "Cart updated" : "Item added to cart",
      cart,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

/**
 * 🛒 GET CART
 */
exports.getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const role = req.user.role;

    const cart = await Cart.findOne({ user: userId }).populate({
      path: "items.product",
      populate: { path: "category", select: "name slug" },
    });

    if (!cart) {
      return res.json({ success: true, items: [], totalAmount: 0 });
    }

    // Remove inactive products
    cart.items = cart.items.filter(
      (item) =>
        item.product &&
        item.product.isActive !== false &&
        item.product.is_deleted !== true
    );

    await cart.save();

    const items = cart.items.map((item) => {
      const product = item.product.toObject();
      const priceInfo = calculatePriceByRole(product, role);

      delete product.price;
      delete product.customer_discount;
      delete product.wholesale_discount;

      return {
        product,
        cartQuantity: item.quantity,
        price: priceInfo,
        subtotal: priceInfo.finalPrice * item.quantity,
      };
    });

    const totalAmount = items.reduce((sum, i) => sum + i.subtotal, 0);

    res.json({
      success: true,
      userDetails: cart.UserDetails,
      items,
      qrUrl: cart.qrUrl,
      route: cart.route,
      totalAmount,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * 🔄 UPDATE CART
 */
exports.updateCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const role = req.user.role;

    const { productId, quantity, route } = req.body;
    console.log("productId",productId,"quantity",quantity)
    const userDetails = parseUserDetails(req.body);

    const logo = getFile(req, "logo");

    const cart = await Cart.findOne({ user: userId }).populate({
      path: "items.product",
      populate: { path: "category", select: "name slug" },
    });

    if (!cart) return res.status(404).json({ message: "Cart not found" });

    // ✅ Update quantity
    if (productId && quantity !== undefined) {
      const inventory = await Inventory.findOne({ product: productId });

      if (!inventory || inventory.quantity < quantity) {
        return res.status(400).json({
          message: "Insufficient stock",
        });
      }

      const item = cart.items.find(
        (i) => i.product._id.toString() === productId
      );

      if (!item) return res.status(404).json({ message: "Item not found" });

      item.quantity = quantity;
    }

    // ✅ Update user details + logo
    cart.UserDetails = {
      ...cart.UserDetails,
      ...userDetails,
      ...(logo && { logo }),
    };

    // ✅ Update route
    if (route) {
      const BASE_URL =
        process.env.CLIENT_URL?.replace(/\/$/, "") + "/" ||
        "https://tapio.cards/";

      const formattedRoute = formatRoute(route);

      cart.route = formattedRoute;
      cart.qrUrl = formattedRoute
        ? `${BASE_URL}${formattedRoute}`
        : BASE_URL;
    }

    await cart.save();

    // 🔥 Response mapping
    const items = cart.items.map((i) => {
      const product = i.product.toObject();
      const priceInfo = calculatePriceByRole(product, role);

      delete product.price;
      delete product.customer_discount;
      delete product.wholesale_discount;

      return {
        product,
        cartQuantity: i.quantity,
        price: priceInfo,
        subtotal: priceInfo.finalPrice * i.quantity,
      };
    });

    const totalAmount = items.reduce((sum, i) => sum + i.subtotal, 0);

    res.json({
      success: true,
      message: "Cart updated",
      userDetails: cart.UserDetails,
      items,
      qrUrl: cart.qrUrl,
      route: cart.route,
      totalAmount,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

/**
 * ❌ REMOVE ITEM
 */
exports.removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    await cart.save();

    res.json({
      success: true,
      message: "Item removed",
      cart,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};