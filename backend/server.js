const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const { sequelize } = require("./models")

// Load environment variables
dotenv.config()

// Initialize Express app
const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use("/api/auth", require("./routes/authRoutes"))
app.use("/api/inventory", require("./routes/inventoryRoutes"))
app.use("/api/transactions", require("./routes/transactionRoutes"))
app.use("/api/reports", require("./routes/reportRoutes"))

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  })
})

// Default route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Doraemon Inventory Management System API" })
})

// Start server
const PORT = process.env.PORT || 5000
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`)

  try {
    // Sync database
    await sequelize.authenticate()
    console.log("Database connection established successfully.")

    // In development, you might want to sync the database
    // For production, use migrations instead
    if (process.env.NODE_ENV === "development") {
      await sequelize.sync({ alter: true })
      console.log("Database synced")
    }
  } catch (error) {
    console.error("Unable to connect to the database:", error)
  }
})
