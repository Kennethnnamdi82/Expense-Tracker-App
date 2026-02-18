const User = require("../models/User");
const Expense = require("../models/Expense");
const Category = require("../models/Category");

// Get all users (admin only)
exports.getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const total = await User.countDocuments();
    const users = await User.find()
      .select("-password")
      .limit(parseInt(limit))
      .skip(skip);

    res.status(200).json({
      users,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get user details (admin only)
exports.getUserDetails = async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Get user's expense stats
    const expenseCount = await Expense.countDocuments({ userId });
    const totalSpent = await Expense.aggregate([
      { $match: { userId: require("mongoose").Types.ObjectId(userId) } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    res.status(200).json({
      user,
      stats: {
        expenseCount,
        totalSpent: totalSpent[0]?.total || 0,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update user role (admin only)
exports.updateUserRole = async (req, res) => {
  const { userId } = req.params;
  const { role } = req.body;

  // Prevent demoting yourself
  if (userId === req.user.userId) {
    return res.status(400).json({ message: "Cannot change your own role" });
  }

  // Validate role
  if (!["user", "admin"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }

  try {
    const user = await User.findByIdAndUpdate(
      userId,
      { role },
      { new: true },
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User role updated successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Suspend/activate user (admin only)
exports.toggleUserStatus = async (req, res) => {
  const { userId } = req.params;

  // Prevent suspending yourself
  if (userId === req.user.userId) {
    return res.status(400).json({ message: "Cannot suspend your own account" });
  }

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.status(200).json({
      message: `User ${user.isActive ? "activated" : "suspended"} successfully`,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Delete user (admin only)
exports.deleteUser = async (req, res) => {
  const { userId } = req.params;

  // Prevent deleting yourself
  if (userId === req.user.userId) {
    return res.status(400).json({ message: "Cannot delete your own account" });
  }

  try {
    // Delete user and all associated data
    const user = await User.findByIdAndDelete(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Delete user's expenses and categories
    await Expense.deleteMany({ userId });
    await Category.deleteMany({ userId });

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get system-wide analytics (admin only)
exports.getSystemAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalExpenses = await Expense.countDocuments();
    const totalExpensesAmount = await Expense.aggregate([
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const activeUsers = await User.countDocuments({ isActive: true });
    const adminUsers = await User.countDocuments({ role: "admin" });

    res.status(200).json({
      totalUsers,
      activeUsers,
      adminUsers,
      totalExpenses,
      totalExpensesAmount: totalExpensesAmount[0]?.total || 0,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Create default category (admin only)
exports.createDefaultCategory = async (req, res) => {
  const { name, color = "#3B82F6", icon = "tag" } = req.body;

  try {
    // Check if default category already exists
    const existingCategory = await Category.findOne({
      userId: null,
      name,
    });

    if (existingCategory) {
      return res
        .status(400)
        .json({ message: "Default category already exists" });
    }

    const category = new Category({
      name,
      color,
      icon,
      userId: null, // System-wide default
    });

    await category.save();

    res.status(201).json({
      message: "Default category created successfully",
      category,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
