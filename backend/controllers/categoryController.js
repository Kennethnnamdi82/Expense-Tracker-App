const Category = require("../models/Category");

exports.createCategory = async (req, res) => {
  const { name, color = "#3B82F6", icon = "tag" } = req.body;

  try {
    // Check if category already exists for this user
    const existingCategory = await Category.findOne({
      userId: req.user.userId,
      name,
    });

    if (existingCategory) {
      return res.status(400).json({ message: "Category already exists" });
    }

    const category = new Category({
      name,
      color,
      icon,
      userId: req.user.userId,
    });

    await category.save();

    res.status(201).json({
      message: "Category created successfully",
      category,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getCategories = async (req, res) => {
  try {
    // Get user's personal categories + default categories
    const categories = await Category.find({
      $or: [
        { userId: req.user.userId },
        { userId: null }, // Default categories
      ],
    });

    res.status(200).json({ categories });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.updateCategory = async (req, res) => {
  const { categoryId } = req.params;
  const { name, color, icon } = req.body;

  try {
    const category = await Category.findOne({
      _id: categoryId,
      userId: req.user.userId,
    });

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    if (name) category.name = name;
    if (color) category.color = color;
    if (icon) category.icon = icon;

    await category.save();

    res.status(200).json({
      message: "Category updated successfully",
      category,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.deleteCategory = async (req, res) => {
  const { categoryId } = req.params;

  try {
    const category = await Category.findOneAndDelete({
      _id: categoryId,
      userId: req.user.userId,
    });

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.status(200).json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
