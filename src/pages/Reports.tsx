"use client"

import { useState, useEffect } from "react"
import { BarChart2, PieChart, TrendingUp, Download } from "lucide-react"
import Layout from "../components/layout/Layout"
import ReportCard from "../components/reports/ReportCard"
import toast from "react-hot-toast"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from "recharts"

// Mock data for inventory by category
const inventoryByCategory = [
  { name: "Electronics", value: 42 },
  { name: "Clothing", value: 28 },
  { name: "Food", value: 15 },
  { name: "Books", value: 22 },
  { name: "Toys", value: 18 },
]

// Mock data for fast vs slow moving items
const movementData = [
  { name: "Fast Moving", value: 35 },
  { name: "Medium Moving", value: 45 },
  { name: "Slow Moving", value: 20 },
]

// Mock data for inventory valuation over time
const valuationData = [
  { name: "Jan", value: 15000 },
  { name: "Feb", value: 18000 },
  { name: "Mar", value: 22000 },
  { name: "Apr", value: 21000 },
  { name: "May", value: 25000 },
  { name: "Jun", value: 28000 },
]

// Colors for pie chart
const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"]

const Reports = () => {
  const [loading, setLoading] = useState(true)
  const [dateRange, setDateRange] = useState("last30")

  useEffect(() => {
    // Simulate API call
    const fetchData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setLoading(false)
    }

    fetchData()
  }, [])

  const handleExport = (reportType: string, format: "csv" | "pdf") => {
    toast.success(`Exporting ${reportType} report as ${format.toUpperCase()}`)
    // In a real app, this would trigger a download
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
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Reports & Analytics</h1>
            <p className="text-slate-500 dark:text-slate-400">Generate and view inventory reports</p>
          </div>
          <div className="mt-4 md:mt-0">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="last7">Last 7 Days</option>
              <option value="last30">Last 30 Days</option>
              <option value="last90">Last 90 Days</option>
              <option value="lastYear">Last Year</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Inventory by Category */}
          <ReportCard
            title="Inventory by Category"
            description="Distribution of items across different categories"
            icon={<BarChart2 size={24} />}
            onExport={(format) => handleExport("Inventory by Category", format)}
            chart={
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={inventoryByCategory} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                    <XAxis dataKey="name" tick={{ fill: "#6B7280" }} />
                    <YAxis tick={{ fill: "#6B7280" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1E293B",
                        borderColor: "#475569",
                        color: "#F1F5F9",
                      }}
                    />
                    <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            }
          />

          {/* Fast vs Slow Moving Items */}
          <ReportCard
            title="Fast vs Slow Moving Items"
            description="Analysis of item movement speed"
            icon={<PieChart size={24} />}
            onExport={(format) => handleExport("Fast vs Slow Moving Items", format)}
            chart={
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                    <Pie
                      data={movementData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {movementData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1E293B",
                        borderColor: "#475569",
                        color: "#F1F5F9",
                      }}
                    />
                    <Legend />
                  </RePieChart>
                </ResponsiveContainer>
              </div>
            }
          />

          {/* Inventory Valuation */}
          <ReportCard
            title="Inventory Valuation"
            description="Total value of inventory over time"
            icon={<TrendingUp size={24} />}
            onExport={(format) => handleExport("Inventory Valuation", format)}
            chart={
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={valuationData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                    <XAxis dataKey="name" tick={{ fill: "#6B7280" }} />
                    <YAxis tick={{ fill: "#6B7280" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1E293B",
                        borderColor: "#475569",
                        color: "#F1F5F9",
                      }}
                      formatter={(value) => [`$${value}`, "Value"]}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#3B82F6"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            }
          />

          {/* Custom Report Builder */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Custom Report Builder</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Create your own custom reports</p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Report Type</label>
                <select className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white">
                  <option>Inventory Summary</option>
                  <option>Sales Analysis</option>
                  <option>Purchase History</option>
                  <option>Stock Movement</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date Range</label>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="date"
                    className="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white"
                  />
                  <input
                    type="date"
                    className="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Additional Filters
                </label>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="filter1"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
                    />
                    <label htmlFor="filter1" className="ml-2 block text-sm text-slate-700 dark:text-slate-300">
                      Include out of stock items
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="filter2"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
                    />
                    <label htmlFor="filter2" className="ml-2 block text-sm text-slate-700 dark:text-slate-300">
                      Group by category
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="filter3"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
                    />
                    <label htmlFor="filter3" className="ml-2 block text-sm text-slate-700 dark:text-slate-300">
                      Show transaction details
                    </label>
                  </div>
                </div>
              </div>
              <div className="pt-4">
                <button className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  <Download className="w-4 h-4 mr-2" />
                  Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Reports
