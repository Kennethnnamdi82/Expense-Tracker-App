const Expense = require("../models/Expense");
const Category = require("../models/Category");

exports.createExpense = async (req, res) => {
  const { amount, description, category, date } = req.body;

  try {
    // Validate category belongs to user or is a default category
    const categoryExists = await Category.findOne({
      _id: category,
      $or: [{ userId: req.user.userId }, { userId: null }],
    });

    if (!categoryExists) {
      return res.status(400).json({ message: "Invalid category" });
    }

    const expenseDate = new Date(date || Date.now());
    const month = expenseDate.getMonth() + 1;
    const year = expenseDate.getFullYear();

    const expense = new Expense({
      userId: req.user.userId,
      amount,
      description,
      category,
      date: expenseDate,
      month,
      year,
    });

    await expense.save();
    await expense.populate("category");

    res.status(201).json({
      message: "Expense created successfully",
      expense,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getExpenses = async (req, res) => {
  const {
    page = 1,
    limit = 10,
    month,
    year,
    category,
    sortBy = "-date",
  } = req.query;

  try {
    const skip = (page - 1) * limit;
    const filter = { userId: req.user.userId };

    // Add filters
    if (month && year) {
      filter.month = parseInt(month);
      filter.year = parseInt(year);
    }

    if (category) {
      filter.category = category;
    }

    // Get total count and expenses
    const total = await Expense.countDocuments(filter);
    const expenses = await Expense.find(filter)
      .populate("category")
      .sort(sortBy)
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({
      expenses,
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

exports.getExpenseById = async (req, res) => {
  const { expenseId } = req.params;

  try {
    const expense = await Expense.findOne({
      _id: expenseId,
      userId: req.user.userId,
    }).populate("category");

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.status(200).json({ expense });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.updateExpense = async (req, res) => {
  const { expenseId } = req.params;
  const { amount, description, category, date } = req.body;

  try {
    const expense = await Expense.findOne({
      _id: expenseId,
      userId: req.user.userId,
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    // Validate category if provided
    if (category) {
      const categoryExists = await Category.findOne({
        _id: category,
        $or: [{ userId: req.user.userId }, { userId: null }],
      });

      if (!categoryExists) {
        return res.status(400).json({ message: "Invalid category" });
      }

      expense.category = category;
    }

    if (amount !== undefined) expense.amount = amount;
    if (description) expense.description = description;
    if (date) {
      const expenseDate = new Date(date);
      expense.date = expenseDate;
      expense.month = expenseDate.getMonth() + 1;
      expense.year = expenseDate.getFullYear();
    }

    expense.updatedAt = new Date();
    await expense.save();
    await expense.populate("category");

    res.status(200).json({
      message: "Expense updated successfully",
      expense,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.deleteExpense = async (req, res) => {
  const { expenseId } = req.params;

  try {
    const expense = await Expense.findOneAndDelete({
      _id: expenseId,
      userId: req.user.userId,
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.status(200).json({ message: "Expense deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getMonthlyExpenses = async (req, res) => {
  const { month, year } = req.query;

  try {
    const expenses = await Expense.find({
      userId: req.user.userId,
      month: parseInt(month),
      year: parseInt(year),
    }).populate("category");

    res.status(200).json({ expenses });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
