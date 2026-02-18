const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const expenseController = require("../controllers/expenseController");
const authenticateToken = require("../middleware/authenticateToken");

// Create expense
router.post(
  "/",
  authenticateToken,
  [
    body("amount").isFloat({ min: 0 }).withMessage("Valid amount is required"),
    body("description").notEmpty().withMessage("Description is required"),
    body("category").notEmpty().withMessage("Category is required"),
  ],
  expenseController.createExpense,
);

// Get all expenses with pagination and filtering
router.get("/", authenticateToken, expenseController.getExpenses);

// Get monthly expenses
router.get(
  "/monthly/:month/:year",
  authenticateToken,
  expenseController.getMonthlyExpenses,
);

// Get expense by ID
router.get("/:expenseId", authenticateToken, expenseController.getExpenseById);

// Update expense
router.put("/:expenseId", authenticateToken, expenseController.updateExpense);

// Delete expense
router.delete(
  "/:expenseId",
  authenticateToken,
  expenseController.deleteExpense,
);

module.exports = router;
