const { Inventory, Transaction, User } = require("../models")
const { Op } = require("sequelize")

// @desc    Get all inventory items
// @route   GET /api/inventory
// @access  Private
const getInventory = async (req, res) => {
  try {
    const { search, category, status, sort, order } = req.query

    // Build filter conditions
    const whereConditions = {}

    if (search) {
      whereConditions[Op.or] = [{ name: { [Op.iLike]: `%${search}%` } }, { category: { [Op.iLike]: `%${search}%` } }]
    }

    if (category) {
      whereConditions.category = category
    }

    if (status) {
      whereConditions.status = status
    }

    // Build sort options
    const sortField = sort || "name"
    const sortOrder = order || "ASC"

    const items = await Inventory.findAll({
      where: whereConditions,
      order: [[sortField, sortOrder]],
    })

    res.json({
      success: true,
      count: items.length,
      data: items,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}

// @desc    Get single inventory item
// @route   GET /api/inventory/:id
// @access  Private
const getInventoryItem = async (req, res) => {
  try {
    const item = await Inventory.findByPk(req.params.id)

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      })
    }

    res.json({
      success: true,
      data: item,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}

// @desc    Create new inventory item
// @route   POST /api/inventory
// @access  Private (Admin, Manager)
const createInventoryItem = async (req, res) => {
  try {
    const { name, category, quantity, price } = req.body

    // Create item
    const item = await Inventory.create({
      name,
      category,
      quantity,
      price,
    })

    // Create transaction record for this addition
    await Transaction.create({
      type: "purchase",
      quantity,
      itemId: item.id,
      actorId: req.user.id,
      notes: `Initial inventory creation for ${name}`,
    })

    res.status(201).json({
      success: true,
      data: item,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}

// @desc    Update inventory item
// @route   PUT /api/inventory/:id
// @access  Private (Admin, Manager)
const updateInventoryItem = async (req, res) => {
  try {
    const { name, category, quantity, price } = req.body

    // Find item
    const item = await Inventory.findByPk(req.params.id)

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      })
    }

    // Calculate quantity change for transaction record
    const quantityChange = quantity - item.quantity

    // Update item
    item.name = name || item.name
    item.category = category || item.category
    item.quantity = quantity !== undefined ? quantity : item.quantity
    item.price = price || item.price

    await item.save()

    // Create transaction record if quantity changed
    if (quantityChange !== 0) {
      await Transaction.create({
        type: quantityChange > 0 ? "purchase" : "adjustment",
        quantity: Math.abs(quantityChange),
        itemId: item.id,
        actorId: req.user.id,
        notes: `Quantity ${quantityChange > 0 ? "increased" : "decreased"} by ${Math.abs(quantityChange)}`,
      })
    }

    res.json({
      success: true,
      data: item,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}

// @desc    Delete inventory item
// @route   DELETE /api/inventory/:id
// @access  Private (Admin only)
const deleteInventoryItem = async (req, res) => {
  try {
    // Find item
    const item = await Inventory.findByPk(req.params.id)

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      })
    }

    // Create transaction record for deletion
    await Transaction.create({
      type: "adjustment",
      quantity: item.quantity,
      itemId: item.id,
      actorId: req.user.id,
      notes: `Item deleted from inventory: ${item.name}`,
    })

    // Delete item
    await item.destroy()

    res.json({
      success: true,
      message: "Item removed",
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}

module.exports = {
  getInventory,
  getInventoryItem,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
}
