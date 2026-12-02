const Category = require("../models/Category.model");
const slugify = require("slugify");

/**
 * CREATE CATEGORY
 */
exports.createCategory = async (req, res) => {
  try {
    const { name, description, sortOrder } = req.body;

    const slug = slugify(name, { lower: true, strict: true });

    const exists = await Category.findOne({ slug });
    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Category already exists",
      });
    }

    let image = {};
    // 🔹 Use req.files instead of req.file
    if (req.files && req.files.length > 0) {
      const file = req.files[0]; // first converted WebP file
      image = {
        url: file.path, // already has "/uploads/category/filename.webp"
        alt: name,
      };
    }

    const category = await Category.create({
      name,
      slug,
      description,
      sortOrder,
      image,
    });

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * GET ALL CATEGORIES
 */
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find()
      .sort({ sortOrder: 1, createdAt: -1 }); // removed populate

    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * GET SINGLE CATEGORY BY ID
 */
exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id); // removed populate

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    res.status(200).json({
      success: true,
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * UPDATE CATEGORY
 */
exports.updateCategory = async (req, res) => {
  try {
    const { name, description, isActive, sortOrder } = req.body;

    const updateData = { description, isActive, sortOrder };

    if (name) {
      updateData.name = name;
      updateData.slug = slugify(name, { lower: true, strict: true });
    }

    // ✅ Use req.files instead of req.file
    if (req.files && req.files.length > 0) {
      const file = req.files[0];
      updateData.image = {
        url: file.path,
        alt: name || "category",
      };
    }

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * DELETE CATEGORY
 */
exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
