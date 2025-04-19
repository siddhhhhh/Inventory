const express = require("express")
const router = express.Router()
const {
  getInventory,
  getInventoryItem,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
} = require("../controllers/inventoryController")
const { protect } = require("../middleware/authMiddleware")
const { checkRole } = require("../middleware/roleMiddleware")

// Get all inventory items
router.get("/", protect, getInventory)

// Get single inventory item
router.get("/:id", protect, getInventoryItem)

// Create new inventory item (Admin, Manager only)
router.post("/", protect, checkRole("admin", "manager"), createInventoryItem)

// Update inventory item (Admin, Manager only)
router.put("/:id", protect, checkRole("admin", "manager"), updateInventoryItem)

// Delete inventory item (Admin only)
router.delete("/:id", protect, checkRole("admin"), deleteInventoryItem)

module.exports = router
