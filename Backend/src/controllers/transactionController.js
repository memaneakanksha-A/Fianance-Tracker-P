const Transaction = require("../models/Transaction");
const Lead = require("../models/Lead");
const mongoose = require("mongoose");

exports.getTransactions = async (req, res) => {
  try {
    const { budgetId } = req.params;
    let query = { userId: req.user.id };

    if (budgetId && mongoose.Types.ObjectId.isValid(budgetId)) {
      query.budgetId = new mongoose.Types.ObjectId(budgetId);
    }

    const transactions = await Transaction.find(query).sort({ date: -1 });
    res.json({ success: true, transactions });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

exports.addTransaction = async (req, res) => {
  try {
    const { name, amount, category, budgetId } = req.body;

    // Validation
    if (!name || !amount || !budgetId) {
      return res.status(400).json({ success: false, message: "Name, amount, and budgetId required" });
    }

    if (!mongoose.Types.ObjectId.isValid(budgetId)) {
      return res.status(400).json({ success: false, message: "Invalid budget ID" });
    }

    const lead = await Lead.findOne({ _id: budgetId, assignedTo: req.user.id });
    if (!lead) {
      return res.status(404).json({ success: false, message: "Budget not found" });
    }

    const transactionData = {
      name,
      amount: Number(amount),
      category: category || "Shopping",
      budgetId,
      userId: req.user.id,
      date: new Date()
    };

    const transaction = await Transaction.create(transactionData);
    res.status(201).json({ success: true, transaction });
  } catch (error) {
    console.error("Backend Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ... updateTransaction aur deleteTransaction same rahenge
// UPDATE TRANSACTION
exports.updateTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, amount, category, date } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid transaction ID" });
    }

    const transaction = await Transaction.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { 
        name, 
        amount: Number(amount), 
        category, 
        date: date || new Date() 
      },
      { new: true }
    );

    if (!transaction) {
      return res.status(404).json({ success: false, message: "Transaction not found" });
    }

    res.json({ success: true, transaction });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to update transaction" });
  }
};

// DELETE TRANSACTION
exports.deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid transaction ID" });
    }

    const transaction = await Transaction.findOneAndDelete({ _id: id, userId: req.user.id });

    if (!transaction) {
      return res.status(404).json({ success: false, message: "Transaction not found" });
    }

    res.json({ success: true, message: "Transaction deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to delete transaction" });
  }
};