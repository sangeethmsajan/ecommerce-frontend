const products = [
  {
    id: 1,
    name: "Fresh Tomato",
    category: "Vegetable",
    price: "₹40 / kg",
    stock: 120,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1546094096-0df4bcaaa337",
  },
  {
    id: 2,
    name: "Organic Banana",
    category: "Fruit",
    price: "₹60 / dozen",
    stock: 48,
    status: "Low Stock",
    image:
      "https://images.unsplash.com/photo-1574226516831-e1dff420e37f",
  },
  {
    id: 3,
    name: "Fresh Carrot",
    category: "Vegetable",
    price: "₹55 / kg",
    stock: 200,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1447175008436-054170c2e979",
  },
]

function Products() {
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

      {/* Products Table */}
      <div
        className="
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-white/5
        "
      >

        <div className="w-full overflow-x-auto">

          <table className="min-w-[900px]">

            <thead className="border-b border-white/10 bg-white/5">

              <tr className="text-left text-slate-400">

                <th className="px-6 py-4 font-medium">
                  Product
                </th>

                <th className="px-6 py-4 font-medium">
                  Category
                </th>

                <th className="px-6 py-4 font-medium">
                  Price
                </th>

                <th className="px-6 py-4 font-medium">
                  Stock
                </th>

                <th className="px-6 py-4 font-medium">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {products.map((product) => (
                <tr
                  key={product.id}
                  className="
                    border-b
                    border-white/5
                    transition-all
                    hover:bg-white/5
                  "
                >

                  {/* Product */}
                  <td className="px-6 py-5">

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

                  </td>

                  {/* Category */}
                  <td className="px-6 py-5">
                    {product.category}
                  </td>

                  {/* Price */}
                  <td className="px-6 py-5">
                    {product.price}
                  </td>

                  {/* Stock */}
                  <td className="px-6 py-5">
                    {product.stock}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-5">

                    <span
                      className={`
                        rounded-full
                        px-3
                        py-1
                        text-sm
                        font-medium
                        ${
                          product.status ===
                          "In Stock"
                            ? "bg-emerald-500/15 text-emerald-400"
                            : "bg-yellow-500/15 text-yellow-400"
                        }
                      `}
                    >
                      {product.status}
                    </span>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  )
}

export default Products