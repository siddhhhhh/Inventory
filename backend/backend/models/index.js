const db = require("../config/db");

// Import model functions
const User = require("./user");
const Inventory = require("./inventory");
const Transaction = require("./transaction");

// Initialize models with raw `db` (pg.Pool)
module.exports = {
  db,
  User,
  Inventory,
  Transaction,
};
