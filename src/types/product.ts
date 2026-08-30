export interface Rating {
  rate: number
  count: number
}

export interface Category {
  slug: string
  name: string
  url: string
}

export interface Product {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number | Rating
  stock: number
  tags: string[]
  brand?: string
  thumbnail: string
  images: string[]
}

export interface ProductApiResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export interface ApiErrorResponse {
  message?: string
}
