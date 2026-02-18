require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");
const Category = require("../models/Category");
const Expense = require("../models/Expense");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Expense.deleteMany({});

    // Create default categories (system-wide)
    const defaultCategories = [
      { name: "Food", color: "#F59E0B", icon: "utensils" },
      { name: "Transport", color: "#EF4444", icon: "car" },
      { name: "Entertainment", color: "#8B5CF6", icon: "music" },
      { name: "Utilities", color: "#3B82F6", icon: "zap" },
      { name: "Health", color: "#10B981", icon: "activity" },
      { name: "Shopping", color: "#EC4899", icon: "shopping-bag" },
      { name: "Education", color: "#06B6D4", icon: "book" },
      { name: "Other", color: "#6B7280", icon: "circle" },
    ];

    const createdCategories = await Category.insertMany(defaultCategories);
    console.log("Default categories created");

    // Create test users
    const adminUser = await User.create({
      name: "Admin User",
      email: "admin@test.com",
      password: "admin123",
      role: "admin",
    });

    const regularUser1 = await User.create({
      name: "John Doe",
      email: "john@test.com",
      password: "john123",
      role: "user",
    });

    const regularUser2 = await User.create({
      name: "Jane Smith",
      email: "jane@test.com",
      password: "jane123",
      role: "user",
    });

    console.log("Users created");

    // Create sample expenses for John Doe
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1;
    const currentYear = currentDate.getFullYear();

    const expenses = [
      {
        userId: regularUser1._id,
        amount: 45.5,
        description: "Lunch at restaurant",
        category: createdCategories[0]._id, // Food
        date: new Date(currentYear, currentDate.getMonth(), 1),
        month: currentMonth,
        year: currentYear,
      },
      {
        userId: regularUser1._id,
        amount: 120.0,
        description: "Uber rides",
        category: createdCategories[1]._id, // Transport
        date: new Date(currentYear, currentDate.getMonth(), 5),
        month: currentMonth,
        year: currentYear,
      },
      {
        userId: regularUser1._id,
        amount: 25.0,
        description: "Movie tickets",
        category: createdCategories[2]._id, // Entertainment
        date: new Date(currentYear, currentDate.getMonth(), 10),
        month: currentMonth,
        year: currentYear,
      },
      {
        userId: regularUser1._id,
        amount: 89.99,
        description: "Electricity bill",
        category: createdCategories[3]._id, // Utilities
        date: new Date(currentYear, currentDate.getMonth(), 15),
        month: currentMonth,
        year: currentYear,
      },
      {
        userId: regularUser1._id,
        amount: 65.0,
        description: "Doctor visit",
        category: createdCategories[4]._id, // Health
        date: new Date(currentYear, currentDate.getMonth(), 20),
        month: currentMonth,
        year: currentYear,
      },
      {
        userId: regularUser1._id,
        amount: 150.0,
        description: "New clothes",
        category: createdCategories[5]._id, // Shopping
        date: new Date(currentYear, currentDate.getMonth(), 22),
        month: currentMonth,
        year: currentYear,
      },
    ];

    // Sample expenses for Jane Smith
    const expensesJane = [
      {
        userId: regularUser2._id,
        amount: 35.0,
        description: "Breakfast",
        category: createdCategories[0]._id, // Food
        date: new Date(currentYear, currentDate.getMonth(), 3),
        month: currentMonth,
        year: currentYear,
      },
      {
        userId: regularUser2._id,
        amount: 200.0,
        description: "Gas",
        category: createdCategories[1]._id, // Transport
        date: new Date(currentYear, currentDate.getMonth(), 7),
        month: currentMonth,
        year: currentYear,
      },
      {
        userId: regularUser2._id,
        amount: 999.99,
        description: "Online course",
        category: createdCategories[6]._id, // Education
        date: new Date(currentYear, currentDate.getMonth(), 12),
        month: currentMonth,
        year: currentYear,
      },
    ];

    await Expense.insertMany([...expenses, ...expensesJane]);
    console.log("Sample expenses created");

    console.log("\n✅ Database seeded successfully!");
    console.log("\nTest Credentials:");
    console.log("Admin User: admin@test.com / admin123");
    console.log("Regular User 1: john@test.com / john123");
    console.log("Regular User 2: jane@test.com / jane123");

    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

connectDB().then(() => seedDatabase());
