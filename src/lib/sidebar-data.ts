import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Package,
  Settings,
} from "lucide-react"

export const sidebarItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    title: "Products",
    icon: Package,
    path: "/dashboard/products",
  },
  {
    title: "Orders",
    icon: ShoppingCart,
    path: "/dashboard/orders",
  },
  {
    title: "Customers",
    icon: Users,
    path: "/dashboard/customers",
  },
  {
    title: "Settings",
    icon: Settings,
    path: "/dashboard/settings",
  },
]