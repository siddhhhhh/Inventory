const { Transaction, Inventory, User, sequelize } = require("../models")
const { Op } = require("sequelize")

// @desc    Get all transactions
// @route   GET /api/transactions
// @access  Private
const getTransactions = async (req, res) => {
  try {
    const { search, type, status, startDate, endDate, sort, order } = req.query

    // Build filter conditions
    const whereConditions = {}

    if (type) {
      whereConditions.type = type
    }

    if (status) {
      whereConditions.status = status
    }

    // Date range filter
    if (startDate && endDate) {
      whereConditions.date = {
        [Op.between]: [new Date(startDate), new Date(endDate)],
      }
    } else if (startDate) {
      whereConditions.date = {
        [Op.gte]: new Date(startDate),
      }
    } else if (endDate) {
      whereConditions.date = {
        [Op.lte]: new Date(endDate),
      }
    }

    // Build sort options
    const sortField = sort || "date"
    const sortOrder = order || "DESC"

    const transactions = await Transaction.findAll({
      where: whereConditions,
      include: [
        {
          model: User,
          as: "actor",
          attributes: ["id", "name", "email", "role"],
        },
        {
          model: Inventory,
          as: "item",
          attributes: ["id", "name", "category"],
        },
      ],
      order: [[sortField, sortOrder]],
    })

    // Format response
    const formattedTransactions = transactions.map((transaction) => ({
      id: transaction.id,
      itemName: transaction.item ? transaction.item.name : "Unknown Item",
      type: transaction.type,
      quantity: transaction.quantity,
      date: transaction.date,
      actor: transaction.actor ? transaction.actor.name : "Unknown User",
      status: transaction.status,
      notes: transaction.notes,
    }))

    res.json({
      success: true,
      count: transactions.length,
      data: formattedTransactions,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}

// @desc    Create new transaction
// @route   POST /api/transactions
// @access  Private
const createTransaction = async (req, res) => {
  const t = await sequelize.transaction()

  try {
    const { itemId, type, quantity, notes } = req.body

    // Validate transaction type
    const validTypes = ["purchase", "sale", "transfer", "adjustment"]
    if (!validTypes.includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction type",
      })
    }

    // Find inventory item
    const item = await Inventory.findByPk(itemId, { transaction: t })

    if (!item) {
      await t.rollback()
      return res.status(404).json({
        success: false,
        message: "Item not found",
      })
    }

    // Create transaction
    const transaction = await Transaction.create(
      {
        type,
        quantity,
        itemId,
        actorId: req.user.id,
        notes,
      },
      { transaction: t },
    )

    // Update inventory quantity based on transaction type
    let newQuantity = item.quantity

    if (type === "purchase") {
      newQuantity += quantity
    } else if (type === "sale") {
      newQuantity -= quantity

      // Check if we have enough stock
      if (newQuantity < 0) {
        await t.rollback()
        return res.status(400).json({
          success: false,
          message: "Not enough stock available",
        })
      }
    } else if (type === "transfer") {
      newQuantity -= quantity

      // Check if we have enough stock
      if (newQuantity < 0) {
        await t.rollback()
        return res.status(400).json({
          success: false,
          message: "Not enough stock available",
        })
      }
    } else if (type === "adjustment") {
      // For adjustments, the quantity can be positive or negative
      // Positive means adding to inventory, negative means removing
      newQuantity = quantity
    }

    // Update inventory
    item.quantity = newQuantity
    await item.save({ transaction: t })

    await t.commit()

    // Get user and item details for response
    const fullTransaction = await Transaction.findByPk(transaction.id, {
      include: [
        {
          model: User,
          as: "actor",
          attributes: ["id", "name", "email", "role"],
        },
        {
          model: Inventory,
          as: "item",
          attributes: ["id", "name", "category"],
        },
      ],
    })

    res.status(201).json({
      success: true,
      data: {
        id: fullTransaction.id,
        itemName: fullTransaction.item ? fullTransaction.item.name : "Unknown Item",
        type: fullTransaction.type,
        quantity: fullTransaction.quantity,
        date: fullTransaction.date,
        actor: fullTransaction.actor ? fullTransaction.actor.name : "Unknown User",
        status: fullTransaction.status,
        notes: fullTransaction.notes,
      },
    })
  } catch (error) {
    await t.rollback()
    console.error(error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}

// @desc    Reverse a transaction
// @route   POST /api/transactions/reverse/:id
// @access  Private (Admin, Manager)
const reverseTransaction = async (req, res) => {
  const t = await sequelize.transaction()

  try {
    // Find transaction to reverse
    const transaction = await Transaction.findByPk(req.params.id, {
      include: [
        {
          model: Inventory,
          as: "item",
        },
      ],
      transaction: t,
    })

    if (!transaction) {
      await t.rollback()
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      })
    }

    // Check if transaction is already cancelled or reversed
    if (transaction.status !== "completed") {
      await t.rollback()
      return res.status(400).json({
        success: false,
        message: "Transaction cannot be reversed",
      })
    }

    // Get inventory item
    const item = await Inventory.findByPk(transaction.itemId, { transaction: t })

    if (!item) {
      await t.rollback()
      return res.status(404).json({
        success: false,
        message: "Inventory item not found",
      })
    }

    // Update inventory quantity based on original transaction type
    let newQuantity = item.quantity

    if (transaction.type === "purchase") {
      // Reverse a purchase by removing items
      newQuantity -= transaction.quantity

      // Check if we have enough stock
      if (newQuantity < 0) {
        await t.rollback()
        return res.status(400).json({
          success: false,
          message: "Cannot reverse transaction - not enough stock available",
        })
      }
    } else if (transaction.type === "sale" || transaction.type === "transfer") {
      // Reverse a sale or transfer by adding items back
      newQuantity += transaction.quantity
    } else if (transaction.type === "adjustment") {
      // For adjustments, we need to do the opposite
      newQuantity = item.quantity - transaction.quantity
    }

    // Update inventory
    item.quantity = newQuantity
    await item.save({ transaction: t })

    // Mark original transaction as cancelled
    transaction.status = "cancelled"
    await transaction.save({ transaction: t })

    // Create reversal transaction
    const reversalType =
      transaction.type === "purchase"
        ? "adjustment"
        : transaction.type === "sale"
          ? "adjustment"
          : transaction.type === "transfer"
            ? "adjustment"
            : "adjustment"

    const reversalTransaction = await Transaction.create(
      {
        type: reversalType,
        quantity: transaction.quantity,
        itemId: transaction.itemId,
        actorId: req.user.id,
        notes: `Reversal of transaction ${transaction.id}`,
        reversedTransactionId: transaction.id,
        status: "completed",
      },
      { transaction: t },
    )

    await t.commit()

    res.json({
      success: true,
      message: "Transaction reversed successfully",
      data: {
        originalTransaction: {
          id: transaction.id,
          status: "cancelled",
        },
        reversalTransaction: {
          id: reversalTransaction.id,
          type: reversalTransaction.type,
          quantity: reversalTransaction.quantity,
          date: reversalTransaction.date,
          status: reversalTransaction.status,
        },
      },
    })
  } catch (error) {
    await t.rollback()
    console.error(error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}

module.exports = {
  getTransactions,
  createTransaction,
  reverseTransaction,
}
