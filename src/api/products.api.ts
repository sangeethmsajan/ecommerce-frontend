import type { ProductsResponse } from "@/features/products/types";
import api from "./axios";
type GetProductsParams  = {
    page : number
    limit : number
    category? : string
    search? : string
    sortBy? : string
    sortOrder: "asc" | "desc"
}

export const getProducts =
  async (
    params: GetProductsParams
  ): Promise<ProductsResponse> => {

    const response =
      await api.get("/products", {
        params,
      })

    return response.data
  }