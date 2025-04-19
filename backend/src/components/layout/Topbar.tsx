"use client"

import { Menu, Bell, Sun, Moon } from "lucide-react"
import { useAuth } from "../../contexts/AuthContext"
import { useTheme } from "../../contexts/ThemeContext"

type TopbarProps = {
  onMenuClick: () => void
}

const Topbar = ({ onMenuClick }: TopbarProps) => {
  const { user } = useAuth()
  const { darkMode, toggleDarkMode } = useTheme()

  return (
    <header className="bg-white dark:bg-slate-800 shadow-sm px-4 py-3 flex items-center justify-between">
      {/* Mobile Menu Button */}
      <button
        onClick={onMenuClick}
        className="p-2 rounded-lg text-slate-600 hover:bg-blue-50 dark:text-slate-200 dark:hover:bg-slate-700 md:hidden"
      >
        <Menu size={24} />
      </button>

      {/* Page Title - Hidden on mobile */}
      <h1 className="text-xl font-bold text-slate-800 dark:text-white hidden md:block">Doraemon Inventory System</h1>

      {/* Right Side Actions */}
      <div className="flex items-center space-x-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg text-slate-600 hover:bg-blue-50 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notifications */}
        <button className="p-2 rounded-lg text-slate-600 hover:bg-blue-50 dark:text-slate-200 dark:hover:bg-slate-700 relative">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
            3
          </span>
        </button>

        {/* User Profile */}
        <div className="flex items-center space-x-3">
          <div className="hidden md:block text-right">
            <p className="text-sm font-medium">{user?.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                {user?.role.charAt(0).toUpperCase() + user?.role.slice(1)}
              </span>
            </p>
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center overflow-hidden">
            {user?.avatar ? (
              <img
                src={user.avatar || "/placeholder.svg"}
                alt={user.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = "/placeholder.svg?height=40&width=40"
                }}
              />
            ) : (
              <span className="text-blue-600 font-bold">{user?.name.charAt(0).toUpperCase()}</span>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Topbar
