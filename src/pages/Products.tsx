import { useState } from "react"

import ProductsTable from "../features/products/ProductsTable"

import { useProducts } from "../hooks/useProducts"

function Products() {

  // Pagination
  const [page, setPage] =
    useState(1)

  const [limit] =
    useState(10)

  // Search
  const [search, setSearch] =
    useState("")

  // Filters
  const [category, setCategory] =
    useState("")

  // Sorting
  const [sortBy, setSortBy] =
    useState("name")

  const [sortOrder, setSortOrder] =
    useState<"asc" | "desc">("asc")

  // API Query
  const {
    data,
    isLoading,
    error,
  } = useProducts({
    page,
    limit,
    search,
    category,
    sortBy,
    sortOrder,
  })

  if (error) {
    return (
      <div>
        Failed to load products.
      </div>
    )
  }

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Products
          </h1>

          <p className="mt-2 text-slate-400">
            Manage fruits and vegetables inventory.
          </p>

        </div>

        <button
          className="
            rounded-2xl
            bg-emerald-500
            px-5
            py-3
            font-medium
            text-black
            transition-all
            hover:scale-[1.02]
          "
        >
          Add Product
        </button>

      </div>

      {/* Future Toolbar */}
      <div className="flex flex-wrap gap-4">

        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setPage(1)
          }}
          className="
            rounded-2xl
            border
            border-white/10
            bg-white/5
            px-4
            py-3
            text-sm
            outline-none
            placeholder:text-slate-500
          "
        />

        {/* Category */}
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value)
            setPage(1)
          }}
          className="
            rounded-2xl
            border
            border-white/10
            bg-white/5
            px-4
            py-3
            text-sm
            outline-none
          "
        >

          <option value="">
            All Categories
          </option>

          <option value="Fruit">
            Fruits
          </option>

          <option value="Vegetable">
            Vegetables
          </option>

        </select>

      </div>

      {/* Products Table */}
      <ProductsTable
        data={data?.data || []}
        isLoading={isLoading}
      />

      {/* Pagination */}
      <div className="flex items-center justify-between">

        <p className="text-sm text-slate-400">

          Total Products:
          {" "}
          {data?.pagination.total || 0}

        </p>

        <div className="flex items-center gap-3">

          <button
            disabled={page === 1}
            onClick={() =>
              setPage((prev) => prev - 1)
            }
            className="
              rounded-xl
              border
              border-white/10
              px-4
              py-2
              disabled:opacity-50
            "
          >
            Previous
          </button>

          <span className="text-sm">
            Page {page}
          </span>

          <button
            disabled={
              page ===
              data?.pagination.totalPages
            }
            onClick={() =>
              setPage((prev) => prev + 1)
            }
            className="
              rounded-xl
              border
              border-white/10
              px-4
              py-2
              disabled:opacity-50
            "
          >
            Next
          </button>

        </div>

      </div>

    </div>
  )
}

export default Products