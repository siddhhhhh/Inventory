const express = require("express")
const router = express.Router()
const {
  getSummary,
  getFastSlowMoving,
  exportInventoryCsv,
  exportInventoryPdf,
} = require("../controllers/reportController")
const { protect } = require("../middleware/authMiddleware")
const { checkRole } = require("../middleware/roleMiddleware")

// Get dashboard summary
router.get("/summary", protect, getSummary)

// Get fast vs slow moving items
router.get("/fast-slow", protect, getFastSlowMoving)

// Export inventory to CSV
router.get("/export/csv", protect, exportInventoryCsv)

// Export inventory to PDF
router.get("/export/pdf", protect, exportInventoryPdf)

module.exports = router
