const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const userController = require("../controllers/userController");
const authenticateToken = require("../middleware/authenticateToken");
const authorizeRole = require("../middleware/authorizeRole");

// All admin routes require admin role
router.use(authenticateToken, authorizeRole(["admin"]));

// Get all users
router.get("/users", userController.getAllUsers);

// Get user details
router.get("/users/:userId", userController.getUserDetails);

// Update user role
router.put(
  "/users/:userId/role",
  [body("role").isIn(["user", "admin"]).withMessage("Invalid role")],
  userController.updateUserRole,
);

// Toggle user status (suspend/activate)
router.put("/users/:userId/status", userController.toggleUserStatus);

// Delete user
router.delete("/users/:userId", userController.deleteUser);

// Get system analytics
router.get("/analytics/system", userController.getSystemAnalytics);

// Create default category
router.post(
  "/categories",
  [
    body("name").notEmpty().withMessage("Category name is required"),
    body("color")
      .optional()
      .isHexColor()
      .withMessage("Valid hex color is required"),
  ],
  userController.createDefaultCategory,
);

module.exports = router;
