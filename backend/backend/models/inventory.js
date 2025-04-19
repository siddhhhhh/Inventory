module.exports = (sequelize, DataTypes) => {
  const Inventory = sequelize.define(
    "Inventory",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      category: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.0,
      },
      status: {
        type: DataTypes.ENUM("In Stock", "Low Stock", "Out of Stock"),
        defaultValue: "In Stock",
      },
      lastUpdated: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      hooks: {
        beforeSave: (item) => {
          // Update status based on quantity
          if (item.quantity <= 0) {
            item.status = "Out of Stock"
          } else if (item.quantity < 10) {
            item.status = "Low Stock"
          } else {
            item.status = "In Stock"
          }

          // Update lastUpdated timestamp
          item.lastUpdated = new Date()
        },
      },
    },
  )

  // Associate with other models
  Inventory.associate = (models) => {
    Inventory.hasMany(models.Transaction, {
      foreignKey: "itemId",
      as: "transactions",
    })
  }

  return Inventory
}
