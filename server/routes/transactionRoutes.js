const express = require("express");
const router = express.Router();

const {
  addTransaction,
  getTransactions,
  getTransaction,
  updateTransaction,
  deleteTransaction,
} = require("../controllers/transactionController");

const { protect } = require("../middleware/authMiddleware");

// ===============================
// Transaction Routes
// ===============================

// Get All Transactions
// Add New Transaction
router
  .route("/")
  .get(protect, getTransactions)
  .post(protect, addTransaction);

// Get Single Transaction
// Update Transaction
// Delete Transaction
router
  .route("/:id")
  .get(protect, getTransaction)
  .put(protect, updateTransaction)
  .delete(protect, deleteTransaction);

module.exports = router;