const { Inventory, Transaction, User, sequelize } = require("../models")
const { Op } = require("sequelize")
const { exportToCsv, exportToPdf } = require("../utils/exportUtils")

// @desc    Get dashboard summary stats
// @route   GET /api/reports/summary
// @access  Private
const getSummary = async (req, res) => {
  try {
    // Get total items count
    const totalItems = await Inventory.count()

    // Get items by status
    const inStock = await Inventory.count({ where: { status: "In Stock" } })
    const lowStock = await Inventory.count({ where: { status: "Low Stock" } })
    const outOfStock = await Inventory.count({ where: { status: "Out of Stock" } })

    // Get inventory value
    const inventoryValue = await Inventory.sum(sequelize.literal("price * quantity"))

    // Get recent transactions
    const recentTransactions = await Transaction.findAll({
      limit: 5,
      order: [["date", "DESC"]],
      include: [
        {
          model: User,
          as: "actor",
          attributes: ["id", "name", "role"],
        },
        {
          model: Inventory,
          as: "item",
          attributes: ["id", "name", "category"],
        },
      ],
    })

    // Format recent transactions
    const formattedTransactions = recentTransactions.map((transaction) => ({
      id: transaction.id,
      itemName: transaction.item ? transaction.item.name : "Unknown Item",
      type: transaction.type,
      quantity: transaction.quantity,
      date: transaction.date,
      actor: transaction.actor ? transaction.actor.name : "Unknown User",
      status: transaction.status,
    }))

    // Get inventory by category
    const inventoryByCategory = await Inventory.findAll({
      attributes: ["category", [sequelize.fn("COUNT", sequelize.col("id")), "count"]],
      group: ["category"],
      order: [[sequelize.literal("count"), "DESC"]],
    })

    // Get inventory trends (mock data for now)
    // In a real app, you would query transactions by month
    const inventoryTrends = [
      { name: "Jan", inStock: 40, outOfStock: 5 },
      { name: "Feb", inStock: 45, outOfStock: 3 },
      { name: "Mar", inStock: 50, outOfStock: 2 },
      { name: "Apr", inStock: 48, outOfStock: 4 },
      { name: "May", inStock: 52, outOfStock: 3 },
      { name: "Jun", inStock: 58, outOfStock: 1 },
    ]

    res.json({
      success: true,
      data: {
        stats: {
          totalItems,
          inStock,
          lowStock,
          outOfStock,
          inventoryValue: inventoryValue || 0,
        },
        recentTransactions: formattedTransactions,
        inventoryByCategory,
        inventoryTrends,
      },
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}

// @desc    Get fast vs slow moving items
// @route   GET /api/reports/fast-slow
// @access  Private
const getFastSlowMoving = async (req, res) => {
  try {
    // Get date range from query params or default to last 30 days
    const { days = 30 } = req.query
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - Number.parseInt(days))

    // Get all inventory items
    const items = await Inventory.findAll({
      attributes: ["id", "name", "category", "quantity"],
    })

    // For each item, get transaction count
    const itemsWithMovement = await Promise.all(
      items.map(async (item) => {
        const transactionCount = await Transaction.count({
          where: {
            itemId: item.id,
            date: { [Op.gte]: startDate },
            type: { [Op.in]: ["sale", "transfer"] },
          },
        })

        // Determine movement category
        let movementCategory
        if (transactionCount >= 10) {
          movementCategory = "Fast Moving"
        } else if (transactionCount >= 5) {
          movementCategory = "Medium Moving"
        } else {
          movementCategory = "Slow Moving"
        }

        return {
          id: item.id,
          name: item.name,
          category: item.category,
          quantity: item.quantity,
          transactionCount,
          movementCategory,
        }
      }),
    )

    // Group by movement category
    const fastMoving = itemsWithMovement.filter((item) => item.movementCategory === "Fast Moving")
    const mediumMoving = itemsWithMovement.filter((item) => item.movementCategory === "Medium Moving")
    const slowMoving = itemsWithMovement.filter((item) => item.movementCategory === "Slow Moving")

    // Summary for pie chart
    const summary = [
      { name: "Fast Moving", value: fastMoving.length },
      { name: "Medium Moving", value: mediumMoving.length },
      { name: "Slow Moving", value: slowMoving.length },
    ]

    res.json({
      success: true,
      data: {
        summary,
        details: {
          fastMoving,
          mediumMoving,
          slowMoving,
        },
      },
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}

// @desc    Export inventory to CSV
// @route   GET /api/reports/export/csv
// @access  Private
const exportInventoryCsv = async (req, res) => {
  try {
    // Get all inventory items
    const items = await Inventory.findAll({
      attributes: ["id", "name", "category", "quantity", "price", "status", "lastUpdated"],
      order: [["name", "ASC"]],
    })

    // Convert to CSV
    const csv = await exportToCsv(items, "inventory")

    // Set headers for file download
    res.setHeader("Content-Type", "text/csv")
    res.setHeader("Content-Disposition", "attachment; filename=inventory-export.csv")

    // Send CSV data
    res.send(csv)
  } catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}

// @desc    Export inventory to PDF
// @route   GET /api/reports/export/pdf
// @access  Private
const exportInventoryPdf = async (req, res) => {
  try {
    // Get all inventory items
    const items = await Inventory.findAll({
      attributes: ["id", "name", "category", "quantity", "price", "status", "lastUpdated"],
      order: [["name", "ASC"]],
    })

    // Convert to PDF
    const pdf = await exportToPdf(items, "Inventory Report")

    // Set headers for file download
    res.setHeader("Content-Type", "application/pdf")
    res.setHeader("Content-Disposition", "attachment; filename=inventory-report.pdf")

    // Send PDF data
    res.send(pdf)
  } catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}

module.exports = {
  getSummary,
  getFastSlowMoving,
  exportInventoryCsv,
  exportInventoryPdf,
}
