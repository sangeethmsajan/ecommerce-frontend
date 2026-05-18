export type ProductStatus =
  | "IN_STOCK"
  | "LOW_STOCK"
  | "OUT_OF_STOCK"

export type ProductCategory =
  | "Fruit"
  | "Vegetable"

export type Product = {
  id: number

  name: string

  category: ProductCategory

  price: number

  stock: number

  image: string

  status: ProductStatus
}

export type ProductsResponse = {
  success: boolean

  data: Product[]

  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}