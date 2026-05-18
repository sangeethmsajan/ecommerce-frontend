import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"

import type {
  ColumnDef,
} from "@tanstack/react-table"

type DataTableProps<TData> = {
  columns: ColumnDef<TData>[]
  data: TData[]
}

function DataTable<TData>({
  columns,
  data,
}: DataTableProps<TData>) {

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel:
      getCoreRowModel(),
  })

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="border-b border-white/10">

            {table
              .getHeaderGroups()
              .map((headerGroup) => (

                <tr key={headerGroup.id}>

                  {headerGroup.headers.map(
                    (header) => (

                      <th
                        key={header.id}
                        className="
                          px-6
                          py-4
                          text-left
                          text-sm
                          font-medium
                          text-slate-400
                        "
                      >

                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}

                      </th>
                    )
                  )}

                </tr>
              ))}

          </thead>

          <tbody>

            {table
              .getRowModel()
              .rows
              .map((row) => (

                <tr
                  key={row.id}
                  className="
                    border-b
                    border-white/5
                    hover:bg-white/5
                  "
                >

                  {row
                    .getVisibleCells()
                    .map((cell) => (

                      <td
                        key={cell.id}
                        className="px-6 py-4"
                      >

                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}

                      </td>
                    ))}

                </tr>
              ))}

          </tbody>

        </table>

      </div>

    </div>
  )
}

export default DataTable