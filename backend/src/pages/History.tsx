"use client"

import { useState, useEffect } from "react"
import { HistoryIcon, Calendar } from "lucide-react"
import Layout from "../components/layout/Layout"
import TransactionTable from "../components/history/TransactionTable"

type Transaction = {
  id: string
  itemName: string
  type: "purchase" | "sale" | "transfer" | "adjustment"
  quantity: number
  date: string
  actor: string
  status: "completed" | "pending" | "cancelled"
}

// Mock transaction data
const mockTransactions: Transaction[] = [
  {
    id: "1",
    itemName: "Wireless Headphones",
    type: "purchase",
    quantity: 10,
    date: "2023-06-15 09:30:45",
    actor: "John Doe",
    status: "completed",
  },
  {
    id: "2",
    itemName: "Smart Watch",
    type: "sale",
    quantity: -2,
    date: "2023-06-14 14:22:10",
    actor: "Jane Smith",
    status: "completed",
  },
  {
    id: "3",
    itemName: "Bluetooth Speaker",
    type: "purchase",
    quantity: 5,
    date: "2023-06-13 11:15:30",
    actor: "John Doe",
    status: "completed",
  },
  {
    id: "4",
    itemName: "Laptop Bag",
    type: "transfer",
    quantity: -3,
    date: "2023-06-12 16:45:20",
    actor: "Mike Johnson",
    status: "completed",
  },
  {
    id: "5",
    itemName: "USB-C Cable",
    type: "purchase",
    quantity: 20,
    date: "2023-06-11 10:05:15",
    actor: "John Doe",
    status: "completed",
  },
  {
    id: "6",
    itemName: "Wireless Mouse",
    type: "adjustment",
    quantity: -1,
    date: "2023-06-10 13:40:55",
    actor: "Jane Smith",
    status: "completed",
  },
  {
    id: "7",
    itemName: "External Hard Drive",
    type: "sale",
    quantity: -2,
    date: "2023-06-09 15:30:40",
    actor: "Mike Johnson",
    status: "completed",
  },
  {
    id: "8",
    itemName: "Smartphone Case",
    type: "purchase",
    quantity: 15,
    date: "2023-06-08 09:20:10",
    actor: "John Doe",
    status: "completed",
  },
  {
    id: "9",
    itemName: "Wireless Headphones",
    type: "sale",
    quantity: -3,
    date: "2023-06-07 14:10:25",
    actor: "Jane Smith",
    status: "completed",
  },
  {
    id: "10",
    itemName: "Smart Watch",
    type: "transfer",
    quantity: -1,
    date: "2023-06-06 11:55:30",
    actor: "Mike Johnson",
    status: "completed",
  },
]

const History = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    const fetchData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setTransactions(mockTransactions)
      setLoading(false)
    }

    fetchData()
  }, [])

  const handleReverse = (id: string) => {
    // In a real app, this would call an API to reverse the transaction
    // For demo purposes, we'll just update the status
    setTransactions(
      transactions.map((transaction) =>
        transaction.id === id ? { ...transaction, status: "cancelled" as const } : transaction,
      ),
    )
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
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Stock Movement History</h1>
            <p className="text-slate-500 dark:text-slate-400">Track all inventory movements</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-2">
            <button className="inline-flex items-center px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
              <Calendar className="w-4 h-4 mr-2" />
              Date Range
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <HistoryIcon className="w-4 h-4 mr-2" />
              Export History
            </button>
          </div>
        </div>

        {/* Transaction Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                <HistoryIcon size={24} />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Transactions</h3>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{transactions.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                <HistoryIcon size={24} />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">Purchases</h3>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {transactions.filter((t) => t.type === "purchase").length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
                <HistoryIcon size={24} />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">Sales</h3>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {transactions.filter((t) => t.type === "sale").length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                <HistoryIcon size={24} />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">Other</h3>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {transactions.filter((t) => t.type !== "purchase" && t.type !== "sale").length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Transaction Table */}
        <TransactionTable data={transactions} onReverse={handleReverse} />
      </div>
    </Layout>
  )
}

export default History
