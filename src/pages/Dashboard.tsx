import StatCard from "@/components/dashboard/StatCard"

const stats = [
  {
    title: "Today's Revenue",
    value: "₹48,200",
    description: "Fresh produce sales increased today",
    growth: "+12.4%",
  },
  {
    title: "Orders Delivered",
    value: "326",
    description: "Completed vegetable deliveries",
    growth: "+8.1%",
  },
  {
    title: "Active Customers",
    value: "1,284",
    description: "Returning healthy food buyers",
    growth: "+5.7%",
  },
  {
    title: "Low Stock Items",
    value: "18",
    description: "Restock fruits and vegetables soon",
    growth: "-2.3%",
  },
]

function Dashboard() {
    return (
        <div className="space-y-8">

            {/* Header */}
            <div>
                <h1 className="text-4xl font-bold">
                    Hi, Welcome back 👋
                </h1>

                <p className="mt-3 text-slate-400">
                    Monitor your ecommerce analytics and performance.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">

                {stats.map((stat) => (
                    <StatCard
                        key={stat.title}
                        title={stat.title}
                        value={stat.value}
                        description={stat.description}
                        growth={stat.growth}
                    />
                ))}

            </div>

        </div>
    )
}

export default Dashboard