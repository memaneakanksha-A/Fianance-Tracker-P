const express = require("express");
const router = express.Router();
const transactionController = require("../controllers/transactionController");
const authMiddleware = require("../middleware/authMiddleware");

// Sabhi transactions fetch karne ke liye (Simple GET)
router.get("/", authMiddleware, transactionController.getTransactions);

// Nayi transaction add karne ke liye
router.post("/", authMiddleware, transactionController.addTransaction);

// Update aur Delete ke liye
router.put("/:id", authMiddleware, transactionController.updateTransaction);
router.delete("/:id", authMiddleware, transactionController.deleteTransaction);

module.exports = router;