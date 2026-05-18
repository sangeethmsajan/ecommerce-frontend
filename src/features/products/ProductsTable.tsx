import DataTable from "../../components/table/DataTable"

import { columns } from "./columns"

import type { Product } from "./types"

type ProductsTableProps = {
  data: Product[]
  isLoading: boolean
}

function ProductsTable({
  data,
  isLoading,
}: ProductsTableProps) {

  if (isLoading) {
    return (
      <div
        className="
          flex
          h-96
          items-center
          justify-center
          rounded-3xl
          border
          border-white/10
          bg-white/5
        "
      >
        Loading products...
      </div>
    )
  }

  return (
    <DataTable
      columns={columns}
      data={data}
    />
  )
}

export default ProductsTable