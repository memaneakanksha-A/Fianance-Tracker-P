const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    amount: { type: Number, required: true },
    date: { type: Date, default: Date.now },
    // Category add karein kyunki frontend bhej raha hai
    category: { type: String, default: "Shopping" }, 
    // Isse budget se link karne ke liye optional rakhein agar error aa raha hai
    budgetId: { type: mongoose.Schema.Types.ObjectId, ref: "Lead", required: false }, 
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);