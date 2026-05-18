import StatCard from "@/components/dashboard/StatCard"

// make all values growth to zero initial stste

const stats = [
    {
        title: "Today's Revenue",
        value: "0",
        description: "Fresh produce sales increased today",
        growth: "0",
    },
    {
        title: "Orders Delivered",
        value: "0",
        description: "Completed vegetable deliveries",
        growth: "0",
    },
    {
        title: "Active Customers",
        value: "0",
        description: "Returning healthy food buyers",
        growth: "0",
    },
    {
        title: "Low Stock Items",
        value: "0",
        description: "Restock fruits and vegetables soon",
        growth: "0",
    },
]
import { useQuery } from "@tanstack/react-query";
function Dashboard() {
    const { data, isLoading } = useQuery({
        initialData: stats,
        queryKey: ['dashboard'],
        queryFn: () => fetch('http://localhost:3000/api/dashboard').then(res => res.json())

    })
    if(isLoading) {
        return <h1>Loading...</h1>
    }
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
            {data?.map((stat: any) => (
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