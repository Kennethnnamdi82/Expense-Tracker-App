const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const categoryController = require("../controllers/categoryController");
const authenticateToken = require("../middleware/authenticateToken");

// Create category
router.post(
  "/",
  authenticateToken,
  [
    body("name").notEmpty().withMessage("Category name is required"),
    body("color")
      .optional()
      .isHexColor()
      .withMessage("Valid hex color is required"),
  ],
  categoryController.createCategory,
);

// Get all categories
router.get("/", authenticateToken, categoryController.getCategories);

// Update category
router.put(
  "/:categoryId",
  authenticateToken,
  categoryController.updateCategory,
);

// Delete category
router.delete(
  "/:categoryId",
  authenticateToken,
  categoryController.deleteCategory,
);

module.exports = router;
