"use client"

import { AlertTriangle, X } from "lucide-react"
import { useState } from "react"

type AlertBannerProps = {
  title: string
  message: string
  type: "warning" | "error" | "info"
}

const AlertBanner = ({ title, message, type }: AlertBannerProps) => {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  const getTypeClasses = () => {
    switch (type) {
      case "warning":
        return "bg-yellow-50 border-yellow-400 text-yellow-800 dark:bg-yellow-900/30 dark:border-yellow-700 dark:text-yellow-300"
      case "error":
        return "bg-red-50 border-red-400 text-red-800 dark:bg-red-900/30 dark:border-red-700 dark:text-red-300"
      case "info":
        return "bg-blue-50 border-blue-400 text-blue-800 dark:bg-blue-900/30 dark:border-blue-700 dark:text-blue-300"
      default:
        return "bg-blue-50 border-blue-400 text-blue-800 dark:bg-blue-900/30 dark:border-blue-700 dark:text-blue-300"
    }
  }

  return (
    <div className={`border-l-4 p-4 rounded-r-lg mb-6 ${getTypeClasses()}`}>
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <div className="ml-3 flex-1">
          <h3 className="text-sm font-medium">{title}</h3>
          <div className="mt-1 text-sm opacity-90">{message}</div>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="ml-auto flex-shrink-0 -mt-1 -mr-1 p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

export default AlertBanner
