const db = require("../config/db");

// Import model functions
const User = require("./user")(db);
const Inventory = require("./inventory")(db);
const Transaction = require("./transaction")(db);

module.exports = {
  db,
  User,
  Inventory,
  Transaction,
};