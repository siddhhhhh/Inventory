import type { ReactNode } from "react"

type StatsCardProps = {
  title: string
  value: string | number
  icon: ReactNode
  trend?: {
    value: number
    isPositive: boolean
  }
  color: "blue" | "green" | "yellow" | "red"
}

const StatsCard = ({ title, value, icon, trend, color }: StatsCardProps) => {
  const getColorClasses = () => {
    switch (color) {
      case "blue":
        return "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
      case "green":
        return "bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400"
      case "yellow":
        return "bg-yellow-50 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400"
      case "red":
        return "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400"
      default:
        return "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
    }
  }

  const getIconBgClasses = () => {
    switch (color) {
      case "blue":
        return "bg-blue-100 dark:bg-blue-800"
      case "green":
        return "bg-green-100 dark:bg-green-800"
      case "yellow":
        return "bg-yellow-100 dark:bg-yellow-800"
      case "red":
        return "bg-red-100 dark:bg-red-800"
      default:
        return "bg-blue-100 dark:bg-blue-800"
    }
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6 transition-all hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{title}</h3>
          <p className="text-2xl font-bold">{value}</p>

          {trend && (
            <div className="flex items-center mt-2">
              <span
                className={`text-xs font-medium ${trend.isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}
              >
                {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 ml-1">vs last month</span>
            </div>
          )}
        </div>

        <div className={`p-3 rounded-lg ${getIconBgClasses()}`}>{icon}</div>
      </div>
    </div>
  )
}

export default StatsCard
