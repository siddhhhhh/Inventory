const { User, Inventory, Transaction, sequelize } = require("../models")
const bcrypt = require("bcryptjs")

// Seed database with initial data
const seedDatabase = async () => {
  try {
    console.log("Starting database seed...")

    // Clear existing data
    await sequelize.sync({ force: true })
    console.log("Database tables created")

    // Create users
    const users = await User.bulkCreate([
      {
        name: "Admin User",
        email: "admin@doraemon.com",
        password: "password",
        role: "admin",
        avatar: "/avatars/admin.png",
      },
      {
        name: "Manager User",
        email: "manager@doraemon.com",
        password: "password",
        role: "manager",
        avatar: "/avatars/manager.png",
      },
      {
        name: "Staff User",
        email: "staff@doraemon.com",
        password: "password",
        role: "staff",
        avatar: "/avatars/staff.png",
      },
    ])

    console.log(`${users.length} users created`)

    // Create inventory items
    const items = await Inventory.bulkCreate([
      {
        name: "Wireless Headphones",
        category: "Electronics",
        quantity: 25,
        price: 89.99,
        status: "In Stock",
      },
      {
        name: "Smart Watch",
        category: "Electronics",
        quantity: 12,
        price: 199.99,
        status: "In Stock",
      },
      {
        name: "Bluetooth Speaker",
        category: "Electronics",
        quantity: 8,
        price: 59.99,
        status: "Low Stock",
      },
      {
        name: "Laptop Bag",
        category: "Accessories",
        quantity: 0,
        price: 45.99,
        status: "Out of Stock",
      },
      {
        name: "USB-C Cable",
        category: "Accessories",
        quantity: 50,
        price: 12.99,
        status: "In Stock",
      },
      {
        name: "Wireless Mouse",
        category: "Electronics",
        quantity: 15,
        price: 29.99,
        status: "In Stock",
      },
      {
        name: "External Hard Drive",
        category: "Storage",
        quantity: 5,
        price: 119.99,
        status: "Low Stock",
      },
      {
        name: "Smartphone Case",
        category: "Accessories",
        quantity: 30,
        price: 19.99,
        status: "In Stock",
      },
    ])

    console.log(`${items.length} inventory items created`)

    // Create transactions
    const transactions = await Transaction.bulkCreate([
      {
        type: "purchase",
        quantity: 10,
        itemId: items[0].id,
        actorId: users[0].id,
        notes: "Initial stock purchase",
        date: new Date(2023, 5, 15, 9, 30, 45),
      },
      {
        type: "sale",
        quantity: 2,
        itemId: items[1].id,
        actorId: users[1].id,
        notes: "Customer purchase",
        date: new Date(2023, 5, 14, 14, 22, 10),
      },
      {
        type: "purchase",
        quantity: 5,
        itemId: items[2].id,
        actorId: users[0].id,
        notes: "Restocking",
        date: new Date(2023, 5, 13, 11, 15, 30),
      },
      {
        type: "transfer",
        quantity: 3,
        itemId: items[3].id,
        actorId: users[2].id,
        notes: "Transferred to warehouse B",
        date: new Date(2023, 5, 12, 16, 45, 20),
      },
      {
        type: "purchase",
        quantity: 20,
        itemId: items[4].id,
        actorId: users[0].id,
        notes: "Bulk purchase",
        date: new Date(2023, 5, 11, 10, 5, 15),
      },
      {
        type: "adjustment",
        quantity: 1,
        itemId: items[5].id,
        actorId: users[1].id,
        notes: "Inventory adjustment - damaged item",
        date: new Date(2023, 5, 10, 13, 40, 55),
      },
      {
        type: "sale",
        quantity: 2,
        itemId: items[6].id,
        actorId: users[2].id,
        notes: "Customer purchase",
        date: new Date(2023, 5, 9, 15, 30, 40),
      },
      {
        type: "purchase",
        quantity: 15,
        itemId: items[7].id,
        actorId: users[0].id,
        notes: "New stock arrival",
        date: new Date(2023, 5, 8, 9, 20, 10),
      },
      {
        type: "sale",
        quantity: 3,
        itemId: items[0].id,
        actorId: users[1].id,
        notes: "Customer purchase",
        date: new Date(2023, 5, 7, 14, 10, 25),
      },
      {
        type: "transfer",
        quantity: 1,
        itemId: items[1].id,
        actorId: users[2].id,
        notes: "Transferred to store display",
        date: new Date(2023, 5, 6, 11, 55, 30),
      },
    ])

    console.log(`${transactions.length} transactions created`)

    console.log("Database seeding completed successfully")
  } catch (error) {
    console.error("Error seeding database:", error)
  }
}

// Run seeder if executed directly
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log("Seed completed, exiting")
      process.exit(0)
    })
    .catch((err) => {
      console.error("Seed failed:", err)
      process.exit(1)
    })
}

module.exports = seedDatabase
