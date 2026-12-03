// controllers/product.controller.js
const Product = require("../models/Product.model");
const Inventory = require("../models/Inventory.model");
const slugify = require("slugify");

const getDuplicateProductMessage = (err) => {
  if (err?.keyPattern?.slug || err?.keyValue?.slug) {
    return "Product name already exists";
  }
  return "Product code already exists";
};
const formatProductByRole = (product, role) => {
  const obj = product.toObject();

  // 🚫 HIDE PRODUCT FOR CUSTOMER & WHOLESALE
  if (role !== "admin") {
    if (obj.isActive === false || obj.is_deleted === true) {
      return null; // ⛔ hide this product
    }
  }

  const wholesalePrice = obj.price?.wholesale_price || 0;
  const customerPrice = obj.price?.customer_price || 0;

  const customerDiscount = obj.customer_discount || 0;
  const wholesaleDiscount = obj.wholesale_discount || 0;

  let basePrice = 0;
  let discountValue = 0;

  if (role === "customer") {
    basePrice = customerPrice;
    discountValue = customerDiscount;
  }

  if (role === "wholesale") {
    basePrice = wholesalePrice;
    discountValue = wholesaleDiscount;
  }

  const finalPrice = basePrice - (basePrice * discountValue) / 100;

  // ✅ price object
  const price = { role };

  // 🧑‍💼 ADMIN → show everything
  if (role === "admin") {
    price.customer_price = customerPrice;
    price.customer_discount = customerDiscount;
    price.wholesale_price = wholesalePrice;
    price.wholesale_discount = wholesaleDiscount;
  }

  // 👤 CUSTOMER
  if (role === "customer") {
    price.customer_price = customerPrice;
    price.customer_discount = customerDiscount;
    price.finalPrice = finalPrice;
  }

  // 📦 WHOLESALE
  if (role === "wholesale") {
    price.wholesale_price = wholesalePrice;
    price.wholesale_discount = wholesaleDiscount;
    price.finalPrice = finalPrice;
  }

  // ❌ remove internal fields
  delete obj.customer_discount;
  delete obj.wholesale_discount;

  return {
    ...obj,
    price,
  };
};

/**
 * CREATE PRODUCT
 */
exports.createProduct = async (req, res) => {
  try {
    const {
      name,
      product_Code,
      category,
      description,
      wholesale_price,
      customer_price,
      stock,
      initialStock,
      unit,
      customer_discount,
      wholesale_discount,
      isActive,
      productType,
    } = req.body;

    if (!product_Code) {
      return res.status(400).json({
        success: false,
        message: "Product code is required",
      });
    }

    // Check duplicate product code
    const existingCode = await Product.findOne({
      product_Code: product_Code.toUpperCase(),
    });
    if (existingCode) {
      return res.status(409).json({
        success: false,
        message: "Product code already exists",
      });
    }

    const openingStock = Number(initialStock ?? stock ?? 0);

    const product = await Product.create({
      name,
      product_Code: product_Code.toUpperCase(),
      slug: slugify(name, { lower: true, strict: true }),
      category,
      description,
      unit,
      quantity: openingStock,
      currentStock: openingStock,
      productType: productType || "new_arrival",
      price: {
        wholesale_price: Number(wholesale_price),
        customer_price: Number(customer_price),
      },
      customer_discount,
      wholesale_discount,
      isActive,
      createdBy: req.user?._id,
      images: req.files
        ? req.files.map((file) => ({
            url: `/uploads/product/${file.filename}`,
            alt: name,
          }))
        : [],
    });

    // Inventory log
    if (openingStock > 0) {
      await Inventory.create({
        product: product._id,
        type: "ADD",
        quantity: openingStock,
        note: "Initial stock on product creation",
        performedBy: req.user?._id,
      });
    }
    // Populate category
    const populatedProduct = await Product.findById(product._id).populate(
      "category",
      "name"
    );
    // Format product based on role
    const role = req.user?.role || "admin"; // fallback to admin if no user
    const formattedProduct = formatProductByRole(populatedProduct, role);

    res.status(201).json({ success: true, data: formattedProduct });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        success: false,
        message: getDuplicateProductMessage(err),
      });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * GET ALL PRODUCTS
 */
exports.getProducts = async (req, res) => {
  try {
    const role = req.user.role;
    const products = await Product.find({ is_deleted: false })
      .populate("category")
      .sort({ createdAt: -1 });

    const data = products.map((product) => formatProductByRole(product, role));
    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Product not available",
      });
    }
    res.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * GET PRODUCT BY ID
 */
exports.getProductById = async (req, res) => {
  try {
    const role = req.user.role;
    const product = await Product.findById(req.params.id).populate("category");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    const data = formatProductByRole(product, role);
    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Product not available",
      });
    }
    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * UPDATE PRODUCT
 */
exports.updateProduct = async (req, res) => {
  try {
    const {
      name,
      product_Code,
      category,
      description,
      unit,
      stock,
      isActive,
      wholesale_price,
      customer_price,
      customer_discount,
      wholesale_discount,
      existingImages,
      productType,
    } = req.body;

    const updates = {
      category,
      description,
      unit,
      isActive,
      customer_discount,
      wholesale_discount,
    };
    if (productType) updates.productType = productType;
    if (stock !== undefined) {
      updates.quantity = Number(stock);
      updates.currentStock = Number(stock);
    }

    // Handle name & slug
    if (name) {
      updates.name = name;
      updates.slug = slugify(name, { lower: true, strict: true });
    }

    // Handle product code (prevent duplicates)
    if (product_Code) {
      const exists = await Product.findOne({
        product_Code: product_Code.toUpperCase(),
        _id: { $ne: req.params.id },
      });
      if (exists) {
        return res.status(409).json({
          success: false,
          message: "Product code already exists",
        });
      }
      updates.product_Code = product_Code.toUpperCase();
    }

    // Handle price updates
    if (wholesale_price || customer_price) {
      updates.price = {
        wholesale_price: Number(wholesale_price),
        customer_price: Number(customer_price),
      };
    }

    // Handle images
    let finalImages = [];
    if (existingImages) finalImages = JSON.parse(existingImages);
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map((file) => ({
        url: `/uploads/product/${file.filename}`,
        alt: name || "",
      }));
      finalImages = [...finalImages, ...newImages];
    }
    updates.images = finalImages;

    const product = await Product.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    }).populate("category", "name");

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    // 🔥 Format product for role before sending
    const formattedProduct = formatProductByRole(product, req.user.role);

    res.json({ success: true, data: formattedProduct });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: getDuplicateProductMessage(error),
      });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * DELETE PRODUCT
 */
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        is_deleted: true,
        isActive: false,
      },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({
      success: true,
      message: "Product soft deleted",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
