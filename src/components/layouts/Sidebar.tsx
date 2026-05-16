import SidebarItem from "./SidebarItem"

import { sidebarItems } from "../../lib/sidebar-data"

type SidebarProps = {
  collapsed: boolean
}

function Sidebar({
  collapsed,
}: SidebarProps) {

  return (
    <aside
      className={`
        h-screen
        border-r
        border-white/10
        bg-[#07111f]
        p-4
        transition-all
        duration-300
        ${
          collapsed
            ? "w-24"
            : "w-72"
        }
      `}
    >

      {/* Logo */}
      <div className="mb-10">

        {!collapsed ? (
          <>
            <h1 className="text-3xl font-bold text-white">
              Acme Corp
            </h1>

            <p className="mt-1 text-sm text-slate-400">
              Ecommerce Admin
            </p>
          </>
        ) : (
          <div className="flex justify-center">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-xl font-bold">
              A
            </div>

          </div>
        )}

      </div>

      {/* Navigation */}
      <nav className="space-y-2">

        {sidebarItems.map((item) => (
          <SidebarItem
            key={item.path}
            title={item.title}
            icon={item.icon}
            path={item.path}
            collapsed={collapsed}
          />
        ))}

      </nav>

    </aside>
  )
}

export default Sidebar