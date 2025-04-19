"use client"

import { X } from "lucide-react"
import Sidebar from "./Sidebar"

type MobileSidebarProps = {
  isOpen: boolean
  onClose: () => void
}

const MobileSidebar = ({ isOpen, onClose }: MobileSidebarProps) => {
  return (
    <>
      {/* Backdrop */}
      {isOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-50 md:hidden`}
      >
        <div className="relative h-full">
          <Sidebar />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white dark:bg-slate-700 shadow-md"
          >
            <X size={20} />
          </button>
        </div>
      </div>
    </>
  )
}

export default MobileSidebar
