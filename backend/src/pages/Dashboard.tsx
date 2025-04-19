"use client"

import { useState, useEffect } from "react"
import { Package, ShoppingCart, AlertTriangle, TrendingUp, BarChart2, PieChart } from "lucide-react"
import Layout from "../components/layout/Layout"
import StatsCard from "../components/dashboard/StatsCard"
import AlertBanner from "../components/dashboard/AlertBanner"
import { useAuth } from "../contexts/AuthContext"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts"

// Mock data for inventory by category
const inventoryByCategory = [
  { name: "Electronics", value: 42 },
  { name: "Clothing", value: 28 },
  { name: "Food", value: 15 },
  { name: "Books", value: 22 },
  { name: "Toys", value: 18 },
]

// Mock data for inventory trends
const inventoryTrends = [
  { name: "Jan", inStock: 40, outOfStock: 5 },
  { name: "Feb", inStock: 45, outOfStock: 3 },
  { name: "Mar", inStock: 50, outOfStock: 2 },
  { name: "Apr", inStock: 48, outOfStock: 4 },
  { name: "May", inStock: 52, outOfStock: 3 },
  { name: "Jun", inStock: 58, outOfStock: 1 },
]

const Dashboard = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalItems: 0,
    inStock: 0,
    lowStock: 0,
    outOfStock: 0,
  })

  useEffect(() => {
    // Simulate API call
    const fetchData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setStats({
        totalItems: 125,
        inStock: 98,
        lowStock: 15,
        outOfStock: 12,
      })
      setLoading(false)
    }

    fetchData()
  }, [])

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
        {/* Welcome Message */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome back, {user?.name}!</h1>
            <p className="text-slate-500 dark:text-slate-400">Here's what's happening with your inventory today.</p>
          </div>
          <div className="mt-4 md:mt-0">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
              <span className="w-2 h-2 mr-1 bg-blue-500 rounded-full"></span>
              Live Updates
            </span>
          </div>
        </div>

        {/* Alerts */}
        <AlertBanner
          type="warning"
          title="Low Stock Alert"
          message="15 items are running low on stock. Consider restocking soon."
        />

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Items"
            value={stats.totalItems}
            icon={<Package size={24} />}
            color="blue"
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="In Stock"
            value={stats.inStock}
            icon={<ShoppingCart size={24} />}
            color="green"
            trend={{ value: 8, isPositive: true }}
          />
          <StatsCard
            title="Low Stock"
            value={stats.lowStock}
            icon={<AlertTriangle size={24} />}
            color="yellow"
            trend={{ value: 5, isPositive: false }}
          />
          <StatsCard
            title="Out of Stock"
            value={stats.outOfStock}
            icon={<TrendingUp size={24} />}
            color="red"
            trend={{ value: 2, isPositive: false }}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bar Chart */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <BarChart2 className="w-5 h-5 text-blue-500 mr-2" />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Inventory by Category</h3>
              </div>
            </div>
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
          </div>

          {/* Line Chart */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <PieChart className="w-5 h-5 text-blue-500 mr-2" />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Inventory Trends</h3>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={inventoryTrends} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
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
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="inStock"
                    stroke="#3B82F6"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="outOfStock"
                    stroke="#EF4444"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((_, index) => (
              <div key={index} className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  {index === 0 ? (
                    <Package size={16} />
                  ) : index === 1 ? (
                    <ShoppingCart size={16} />
                  ) : (
                    <AlertTriangle size={16} />
                  )}
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {index === 0
                      ? "New shipment of electronics arrived"
                      : index === 1
                        ? "15 items sold to Customer #1234"
                        : "Low stock alert for 'Wireless Headphones'"}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {index === 0 ? "2 hours ago" : index === 1 ? "5 hours ago" : "1 day ago"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Dashboard
