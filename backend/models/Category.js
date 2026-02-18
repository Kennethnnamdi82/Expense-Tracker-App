const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    default: "#3B82F6",
  },
  icon: {
    type: String,
    default: "tag",
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null, // null means it's a default/system category
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Ensure unique names per user (but allow same names for different users)
categorySchema.index({ userId: 1, name: 1 }, { unique: true });

module.exports = mongoose.model("Category", categorySchema);
