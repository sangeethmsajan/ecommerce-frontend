import type { ColumnDef } from "@tanstack/react-table"

export type Product = {
  id: number
  image: string
  name: string
  category: string
  price: number
  stock: number
  status: string
}

export const columns: ColumnDef<Product>[] = [
  {
    accessorKey: "name",
    header: "Product",

    cell: ({ row }) => {

      const product = row.original

      return (
        <div className="flex items-center gap-4">

          <img
            src={product.image}
            alt={product.name}
            className="
              h-14
              w-14
              rounded-2xl
              object-cover
            "
          />

          <div>

            <p className="font-medium text-white">
              {product.name}
            </p>

            <p className="text-sm text-slate-400">
              Product ID #{product.id}
            </p>

          </div>

        </div>
      )
    },
  },

  {
    accessorKey: "category",
    header: "Category",
  },

  {
    accessorKey: "price",
    header: "Price",

    cell: ({ row }) => (
      <span>
        ₹{row.original.price}
      </span>
    ),
  },

  {
    accessorKey: "stock",
    header: "Stock",
  },

  {
    accessorKey: "status",
    header: "Status",

    cell: ({ row }) => {

      const status = row.original.status

      return (
        <span
          className={`
            rounded-full
            px-3
            py-1
            text-sm
            font-medium
            ${
              status === "In Stock"
                ? "bg-emerald-500/15 text-emerald-400"
                : "bg-yellow-500/15 text-yellow-400"
            }
          `}
        >
          {status}
        </span>
      )
    },
  },
]