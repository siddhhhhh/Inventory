const express = require("express")
const router = express.Router()
const { getTransactions, createTransaction, reverseTransaction } = require("../controllers/transactionController")
const { protect } = require("../middleware/authMiddleware")
const { checkRole } = require("../middleware/roleMiddleware")

// Get all transactions
router.get("/", protect, getTransactions)

// Create new transaction
router.post("/", protect, createTransaction)

// Reverse a transaction (Admin, Manager only)
router.post("/reverse/:id", protect, checkRole("admin", "manager"), reverseTransaction)

module.exports = router
