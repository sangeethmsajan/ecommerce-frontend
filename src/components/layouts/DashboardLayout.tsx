import { useState } from "react"
import { useLocation } from "react-router-dom"

import { sidebarItems } from "../../../src/lib/sidebar-data"
import {
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react"

import { Outlet } from "react-router-dom"

import Sidebar from "./Sidebar"

function DashboardLayout() {
  const location = useLocation();
  const activeItem = sidebarItems.find(
    (item) =>
      item.path === location.pathname
  )
  const [isSidebarOpen, setIsSidebarOpen] =
    useState(false)

  const [collapsed, setCollapsed] =
    useState(false)

  return (
    <div className="flex min-h-screen bg-[#020817] text-white">

      {/* Desktop Sidebar */}
      <div className="hidden lg:block">

        <Sidebar collapsed={collapsed} />

      </div>

      {/* Mobile Sidebar */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">

          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() =>
              setIsSidebarOpen(false)
            }
          />

          {/* Drawer */}
          <div className="relative z-50 h-full w-72">

            <Sidebar collapsed={false} />

          </div>

        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col">

        {/* Header */}
        <header className="flex h-20 items-center justify-between border-b border-white/10 px-4 md:px-8">

          <div className="flex items-center gap-4">

            {/* Mobile Menu */}
            <button
              className="lg:hidden"
              onClick={() =>
                setIsSidebarOpen(true)
              }
            >
              <Menu size={28} />
            </button>

            {/* Desktop Collapse Toggle */}
            <button
              className="hidden lg:block"
              onClick={() =>
                setCollapsed(!collapsed)
              }
            >
              {collapsed ? (
                <PanelLeftOpen size={24} />
              ) : (
                <PanelLeftClose size={24} />
              )}
            </button>
            <div className="flex items-center gap-3">


              <h2 className="text-xl font-semibold">
                {activeItem?.title || "Dashboard"}
              </h2>

            </div>

          </div>

          {/* Profile */}
          <div className="h-10 w-10 rounded-full bg-emerald-500" />

        </header>

        {/* Content */}
        <main className="flex-1 p-4 md:p-8">
          <Outlet />
        </main>

      </div>

    </div>
  )
}

export default DashboardLayout