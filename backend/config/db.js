require("dotenv").config();
const { Pool } = require("pg");

// Create the pool
const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "doremon",
  password: process.env.DB_PASSWORD || "Meet2525",
  port: Number(process.env.DB_PORT) || 5432,
  ssl: process.env.DB_SSL === "true" ? {
    require: true,
    rejectUnauthorized: false
  } : false,
  max: 5,
  idleTimeoutMillis: 10000,
  connectionTimeoutMillis: 30000,
});

// Test connection
pool.query("SELECT NOW()", (err) => {
  if (err) {
    console.error("❌ Unable to connect to the database:", err.message);
  } else {
    console.log("✅ Connected to PostgreSQL database");
  }
});

module.exports = pool;