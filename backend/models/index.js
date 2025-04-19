const Sequelize = require("sequelize")
const sequelize = require("../config/db")

// Import models
const User = require("./user")
const Inventory = require("./inventory")
const Transaction = require("./transaction")

// Initialize models
const models = {
  User: User(sequelize, Sequelize),
  Inventory: Inventory(sequelize, Sequelize),
  Transaction: Transaction(sequelize, Sequelize),
}

// Set up associations
Object.keys(models).forEach((modelName) => {
  if (models[modelName].associate) {
    models[modelName].associate(models)
  }
})

module.exports = {
  sequelize,
  Sequelize,
  ...models,
}
