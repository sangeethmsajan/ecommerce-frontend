import { Link, useLocation } from "react-router-dom"

type SidebarItemProps = {
  title: string
  icon: React.ElementType
  path: string
  collapsed: boolean
}

function SidebarItem({
  title,
  icon: Icon,
  path,
  collapsed,
}: SidebarItemProps) {

  const location = useLocation()

  const isActive =
    location.pathname === path

  return (
    <Link
      to={path}
      className={`
        flex items-center rounded-2xl px-4 py-3 transition-all duration-200
        ${
          collapsed
            ? "justify-center"
            : "gap-3"
        }
        ${
          isActive
            ? "bg-emerald-500/15 text-emerald-400"
            : "text-slate-400 hover:bg-white/5 hover:text-white"
        }
      `}
    >

      <Icon size={22} />

      {!collapsed && (
        <span className="font-medium">
          {title}
        </span>
      )}

    </Link>
  )
}

export default SidebarItem