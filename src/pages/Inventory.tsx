"use client"

import { useState, useEffect } from "react"
import { Plus, Package } from "lucide-react"
import Layout from "../components/layout/Layout"
import InventoryTable from "../components/inventory/InventoryTable"
import toast from "react-hot-toast"
import { useAuth } from "../contexts/AuthContext"

type InventoryItem = {
  id: string
  name: string
  category: string
  quantity: number
  price: number
  status: "In Stock" | "Low Stock" | "Out of Stock"
  lastUpdated: string
}

// Mock inventory data
const mockInventory: InventoryItem[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    category: "Electronics",
    quantity: 25,
    price: 89.99,
    status: "In Stock",
    lastUpdated: "2023-06-15",
  },
  {
    id: "2",
    name: "Smart Watch",
    category: "Electronics",
    quantity: 12,
    price: 199.99,
    status: "In Stock",
    lastUpdated: "2023-06-14",
  },
  {
    id: "3",
    name: "Bluetooth Speaker",
    category: "Electronics",
    quantity: 8,
    price: 59.99,
    status: "Low Stock",
    lastUpdated: "2023-06-13",
  },
  {
    id: "4",
    name: "Laptop Bag",
    category: "Accessories",
    quantity: 0,
    price: 45.99,
    status: "Out of Stock",
    lastUpdated: "2023-06-12",
  },
  {
    id: "5",
    name: "USB-C Cable",
    category: "Accessories",
    quantity: 50,
    price: 12.99,
    status: "In Stock",
    lastUpdated: "2023-06-11",
  },
  {
    id: "6",
    name: "Wireless Mouse",
    category: "Electronics",
    quantity: 15,
    price: 29.99,
    status: "In Stock",
    lastUpdated: "2023-06-10",
  },
  {
    id: "7",
    name: "External Hard Drive",
    category: "Storage",
    quantity: 5,
    price: 119.99,
    status: "Low Stock",
    lastUpdated: "2023-06-09",
  },
  {
    id: "8",
    name: "Smartphone Case",
    category: "Accessories",
    quantity: 30,
    price: 19.99,
    status: "In Stock",
    lastUpdated: "2023-06-08",
  },
]

const Inventory = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentItem, setCurrentItem] = useState<InventoryItem | null>(null)
  const { hasRole } = useAuth()

  useEffect(() => {
    // Simulate API call
    const fetchData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setInventory(mockInventory)
      setLoading(false)
    }

    fetchData()
  }, [])

  const handleEdit = (item: InventoryItem) => {
    setCurrentItem(item)
    setIsModalOpen(true)
  }

  const handleDelete = (id: string) => {
    setInventory(inventory.filter((item) => item.id !== id))
  }

  const handleAddNew = () => {
    setCurrentItem(null)
    setIsModalOpen(true)
  }

  const handleSave = (item: InventoryItem) => {
    if (currentItem) {
      // Update existing item
      setInventory(inventory.map((i) => (i.id === item.id ? item : i)))
      toast.success("Item updated successfully")
    } else {
      // Add new item
      const newItem = {
        ...item,
        id: (inventory.length + 1).toString(),
        lastUpdated: new Date().toISOString().split("T")[0],
      }
      setInventory([...inventory, newItem])
      toast.success("Item added successfully")
    }
    setIsModalOpen(false)
  }

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Inventory Management</h1>
            <p className="text-slate-500 dark:text-slate-400">Manage your inventory items</p>
          </div>
          {hasRole(["admin", "manager"]) && (
            <button
              onClick={handleAddNew}
              className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Item
            </button>
          )}
        </div>

        {/* Inventory Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                <Package size={24} />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Items</h3>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{inventory.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                <Package size={24} />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">In Stock</h3>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {inventory.filter((item) => item.status === "In Stock").length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
                <Package size={24} />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">Low/Out of Stock</h3>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {inventory.filter((item) => item.status !== "In Stock").length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Inventory Table */}
        <InventoryTable data={inventory} onEdit={handleEdit} onDelete={handleDelete} />
      </div>

      {/* Modal for Add/Edit Item */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-slate-500 opacity-75"></div>
            </div>

            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">
              &#8203;
            </span>

            <div className="inline-block align-bottom bg-white dark:bg-slate-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white dark:bg-slate-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                    <h3 className="text-lg leading-6 font-medium text-slate-900 dark:text-white">
                      {currentItem ? "Edit Item" : "Add New Item"}
                    </h3>
                    <div className="mt-4 space-y-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                          Item Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          className="mt-1 block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white"
                          defaultValue={currentItem?.name || ""}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="category"
                          className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                        >
                          Category
                        </label>
                        <select
                          id="category"
                          className="mt-1 block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white"
                          defaultValue={currentItem?.category || ""}
                        >
                          <option value="Electronics">Electronics</option>
                          <option value="Accessories">Accessories</option>
                          <option value="Storage">Storage</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="quantity"
                          className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                        >
                          Quantity
                        </label>
                        <input
                          type="number"
                          id="quantity"
                          className="mt-1 block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white"
                          defaultValue={currentItem?.quantity || 0}
                          min="0"
                        />
                      </div>
                      <div>
                        <label htmlFor="price" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                          Price ($)
                        </label>
                        <input
                          type="number"
                          id="price"
                          className="mt-1 block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white"
                          defaultValue={currentItem?.price || 0}
                          min="0"
                          step="0.01"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-700 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={() => {
                    const nameInput = document.getElementById("name") as HTMLInputElement
                    const categoryInput = document.getElementById("category") as HTMLSelectElement
                    const quantityInput = document.getElementById("quantity") as HTMLInputElement
                    const priceInput = document.getElementById("price") as HTMLInputElement

                    const quantity = Number.parseInt(quantityInput.value)
                    let status: "In Stock" | "Low Stock" | "Out of Stock"

                    if (quantity === 0) {
                      status = "Out of Stock"
                    } else if (quantity < 10) {
                      status = "Low Stock"
                    } else {
                      status = "In Stock"
                    }

                    const newItem: InventoryItem = {
                      id: currentItem?.id || "0",
                      name: nameInput.value,
                      category: categoryInput.value,
                      quantity: quantity,
                      price: Number.parseFloat(priceInput.value),
                      status: status,
                      lastUpdated: new Date().toISOString().split("T")[0],
                    }

                    handleSave(newItem)
                  }}
                >
                  Save
                </button>
                <button
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-slate-300 dark:border-slate-600 shadow-sm px-4 py-2 bg-white dark:bg-slate-700 text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  )
}

export default Inventory
