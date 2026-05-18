import { useQuery } from "@tanstack/react-query"

import { getProducts } from "../api/products.api"

type UseProductsProps = {
  page: number
  limit: number
  search: string
  category: string
  sortBy: string
  sortOrder: "asc" | "desc"
}

export const useProducts = ({
  page,
  limit,
  search,
  category,
  sortBy,
  sortOrder,
}: UseProductsProps) => {

  return useQuery({
    queryKey: [
      "products",
      page,
      limit,
      search,
      category,
      sortBy,
      sortOrder,
    ],

    queryFn: () =>
      getProducts({
        page,
        limit,
        search,
        category,
        sortBy,
        sortOrder,
      }),

    staleTime: 1000 * 60 * 5,
  })
}