"use client"

import type { ReactNode } from "react"
import { Download, ExternalLink } from "lucide-react"

type ReportCardProps = {
  title: string
  description: string
  icon: ReactNode
  chart: ReactNode
  onExport: (format: "csv" | "pdf") => void
}

const ReportCard = ({ title, description, icon, chart, onExport }: ReportCardProps) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">{icon}</div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onExport("csv")}
            className="p-2 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            title="Export as CSV"
          >
            <Download size={18} />
          </button>
          <button
            onClick={() => onExport("pdf")}
            className="p-2 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            title="Export as PDF"
          >
            <ExternalLink size={18} />
          </button>
        </div>
      </div>
      <div className="p-6">{chart}</div>
    </div>
  )
}

export default ReportCard
