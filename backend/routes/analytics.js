const express = require("express");
const router = express.Router();
const analyticsController = require("../controllers/analyticsController");
const authenticateToken = require("../middleware/authenticateToken");

// Get monthly analytics
router.get(
  "/monthly",
  authenticateToken,
  analyticsController.getMonthlyAnalytics,
);

// Get category-wise analytics
router.get(
  "/category",
  authenticateToken,
  analyticsController.getCategoryWiseAnalytics,
);

// Get yearly trends
router.get("/yearly", authenticateToken, analyticsController.getYearlyTrends);

// Get dashboard summary
router.get(
  "/dashboard/summary",
  authenticateToken,
  analyticsController.getDashboardSummary,
);

module.exports = router;
