const Expense = require("../models/Expense");
const Category = require("../models/Category");

exports.getMonthlyAnalytics = async (req, res) => {
  const { month, year } = req.query;

  try {
    // Get all expenses for the month
    const expenses = await Expense.find({
      userId: req.user.userId,
      month: parseInt(month),
      year: parseInt(year),
    }).populate("category");

    // Calculate category-wise breakdown
    const categoryBreakdown = {};
    let totalAmount = 0;

    expenses.forEach((expense) => {
      const categoryName = expense.category.name;
      if (!categoryBreakdown[categoryName]) {
        categoryBreakdown[categoryName] = {
          amount: 0,
          count: 0,
          color: expense.category.color,
          icon: expense.category.icon,
        };
      }
      categoryBreakdown[categoryName].amount += expense.amount;
      categoryBreakdown[categoryName].count += 1;
      totalAmount += expense.amount;
    });

    res.status(200).json({
      month,
      year,
      totalAmount,
      categoryBreakdown,
      expenses,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getCategoryWiseAnalytics = async (req, res) => {
  const { month, year } = req.query;

  try {
    const expenses = await Expense.find({
      userId: req.user.userId,
      month: parseInt(month),
      year: parseInt(year),
    }).populate("category");

    const categoryData = [];
    const categoryMap = {};

    expenses.forEach((expense) => {
      const categoryId = expense.category._id.toString();
      if (!categoryMap[categoryId]) {
        categoryMap[categoryId] = {
          id: expense.category._id,
          name: expense.category.name,
          color: expense.category.color,
          icon: expense.category.icon,
          amount: 0,
          count: 0,
          percentage: 0,
        };
        categoryData.push(categoryMap[categoryId]);
      }
      categoryMap[categoryId].amount += expense.amount;
      categoryMap[categoryId].count += 1;
    });

    // Calculate percentages
    const totalAmount = categoryData.reduce((sum, cat) => sum + cat.amount, 0);
    categoryData.forEach((cat) => {
      cat.percentage =
        totalAmount > 0 ? ((cat.amount / totalAmount) * 100).toFixed(2) : 0;
    });

    res.status(200).json({
      month,
      year,
      totalAmount,
      categories: categoryData,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getYearlyTrends = async (req, res) => {
  const { year } = req.query;

  try {
    const expenses = await Expense.find({
      userId: req.user.userId,
      year: parseInt(year),
    });

    const monthlyData = Array(12).fill(0);
    const monthlyCount = Array(12).fill(0);

    expenses.forEach((expense) => {
      monthlyData[expense.month - 1] += expense.amount;
      monthlyCount[expense.month - 1] += 1;
    });

    const trends = monthlyData.map((amount, index) => ({
      month: index + 1,
      amount: amount.toFixed(2),
      count: monthlyCount[index],
    }));

    const totalAmount = monthlyData.reduce((sum, val) => sum + val, 0);
    const averageAmount = (totalAmount / 12).toFixed(2);

    res.status(200).json({
      year,
      totalAmount: totalAmount.toFixed(2),
      averageAmount,
      monthlyTrends: trends,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getDashboardSummary = async (req, res) => {
  try {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1;
    const currentYear = currentDate.getFullYear();

    // Current month expenses
    const currentMonthExpenses = await Expense.find({
      userId: req.user.userId,
      month: currentMonth,
      year: currentYear,
    });

    const currentMonthTotal = currentMonthExpenses.reduce(
      (sum, exp) => sum + exp.amount,
      0,
    );

    // Previous month for comparison
    let prevMonth = currentMonth - 1;
    let prevYear = currentYear;
    if (prevMonth === 0) {
      prevMonth = 12;
      prevYear -= 1;
    }

    const prevMonthExpenses = await Expense.find({
      userId: req.user.userId,
      month: prevMonth,
      year: prevYear,
    });

    const prevMonthTotal = prevMonthExpenses.reduce(
      (sum, exp) => sum + exp.amount,
      0,
    );

    // Calculate trends
    const trend =
      prevMonthTotal > 0
        ? (
            ((currentMonthTotal - prevMonthTotal) / prevMonthTotal) *
            100
          ).toFixed(2)
        : 0;

    res.status(200).json({
      currentMonth: {
        month: currentMonth,
        year: currentYear,
        total: currentMonthTotal.toFixed(2),
        count: currentMonthExpenses.length,
      },
      previousMonth: {
        month: prevMonth,
        year: prevYear,
        total: prevMonthTotal.toFixed(2),
        count: prevMonthExpenses.length,
      },
      trend: trend,
      trendDirection: currentMonthTotal > prevMonthTotal ? "up" : "down",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
