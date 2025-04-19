"use client"

import { Link, useLocation } from "react-router-dom"
import { useAuth } from "../../contexts/AuthContext"
import { Home, Package, History, BarChart2, Settings, LogOut } from "lucide-react"

const Sidebar = () => {
  const location = useLocation()
  const { logout, hasRole } = useAuth()

  const isActive = (path: string) => {
    return location.pathname === path
  }

  const navItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <Home size={20} />,
      roles: ["admin", "manager", "staff"],
    },
    {
      name: "Inventory",
      path: "/inventory",
      icon: <Package size={20} />,
      roles: ["admin", "manager", "staff"],
    },
    {
      name: "History",
      path: "/history",
      icon: <History size={20} />,
      roles: ["admin", "manager", "staff"],
    },
    {
      name: "Reports",
      path: "/reports",
      icon: <BarChart2 size={20} />,
      roles: ["admin", "manager"],
    },
    {
      name: "Settings",
      path: "/settings",
      icon: <Settings size={20} />,
      roles: ["admin", "manager", "staff"],
    },
  ]

  return (
    <div className="w-64 h-full bg-white dark:bg-slate-800 shadow-lg flex flex-col">
      {/* Logo */}
      <div className="p-4 border-b border-blue-100 dark:border-slate-700">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-500 rounded-full p-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6 text-white"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M8 14s1.5 2 4 2 4-2 4-2" />
              <line x1="9" y1="9" x2="9.01" y2="9" />
              <line x1="15" y1="9" x2="15.01" y2="9" />
            </svg>
          </div>
          <span className="text-xl font-bold text-blue-600 dark:text-blue-400">Doraemon IMS</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(
          (item) =>
            hasRole(item.roles) && (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                  isActive(item.path)
                    ? "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                    : "hover:bg-blue-50 dark:hover:bg-slate-700"
                }`}
              >
                <span className={isActive(item.path) ? "text-blue-600 dark:text-blue-400" : ""}>{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </Link>
            ),
        )}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-blue-100 dark:border-slate-700">
        <button
          onClick={logout}
          className="flex items-center space-x-3 px-4 py-3 w-full rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar
