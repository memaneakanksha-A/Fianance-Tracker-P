const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    source: { type: String }, // e.g., Website, Referral, etc.
    status: { type: String, default: "New" }, // New, Contacted, Converted
    amount: { type: Number, default: 0 }, // Budget amount
    category: { type: String, default: "💰" }, // Budget category
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", leadSchema);
