// backend/db.js
require("dotenv").config();
const { Pool } = require("pg");

// Parse SSL option
const ssl = process.env.DB_SSL === "true"
  ? {
      require: true,
      rejectUnauthorized: false,
    }
  : false;

// Create the pool
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT) || 5432,
  ssl: ssl,
  max: 5,
  idleTimeoutMillis: 10000,
  connectionTimeoutMillis: 30000,
});

// Test connection
pool.connect()
  .then(client => {
    console.log("✅ Connected to PostgreSQL database");
    client.release();
  })
  .catch(err => {
    console.error("❌ Unable to connect to the database:", err.message);
  });

module.exports = pool;
