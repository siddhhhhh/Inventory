module.exports = (sequelize, DataTypes) => {
  const Transaction = sequelize.define("Transaction", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    type: {
      type: DataTypes.ENUM("purchase", "sale", "transfer", "adjustment"),
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    date: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    status: {
      type: DataTypes.ENUM("completed", "pending", "cancelled"),
      defaultValue: "completed",
    },
    notes: {
      type: DataTypes.TEXT,
    },
    reversedTransactionId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
  })

  // Associate with other models
  Transaction.associate = (models) => {
    Transaction.belongsTo(models.User, {
      foreignKey: "actorId",
      as: "actor",
    })

    Transaction.belongsTo(models.Inventory, {
      foreignKey: "itemId",
      as: "item",
    })

    // Self-reference for reversed transactions
    Transaction.belongsTo(models.Transaction, {
      foreignKey: "reversedTransactionId",
      as: "reversedTransaction",
    })
  }

  return Transaction
}
