type StatCardProps = {
  title: string
  value: string
  description: string
  growth: string
}

function StatCard({
  title,
  value,
  description,
  growth,
}: StatCardProps) {

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div className="flex items-start justify-between">

        <div>
          <p className="text-slate-400 text-sm">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-4">
            {value}
          </h2>
        </div>

        <div className="rounded-full border border-white/10 px-3 py-1 text-sm text-emerald-400">
          {growth}
        </div>

      </div>

      <p className="mt-6 text-white font-medium">
        {description}
      </p>

    </div>
  )
}

export default StatCard