import type { ProductApiResponse } from '../types/product'

const PRODUCTS_API_URL = 'https://dummyjson.com/products'

async function requestProducts(url: string): Promise<ProductApiResponse> {
  try {
    const response = await fetch(url)

    if (!response.ok) {
      throw new Error(
        `Unable to load products: ${response.status} ${response.statusText}.`,
      )
    }

    return (await response.json()) as ProductApiResponse
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('Unable to load products:')) {
      throw error
    }

    throw new Error('Unable to load products. Please check your connection and try again.')
  }
}

export function fetchProducts(): Promise<ProductApiResponse> {
  return requestProducts(PRODUCTS_API_URL)
}

export function searchProducts(query: string): Promise<ProductApiResponse> {
  const searchQuery = encodeURIComponent(query.trim())

  return requestProducts(`${PRODUCTS_API_URL}/search?q=${searchQuery}`)
}

export function fetchProductsByCategory(category: string): Promise<ProductApiResponse> {
  const categoryName = category.trim()

  if (!categoryName) {
    return Promise.reject(new Error('A product category is required.'))
  }

  return requestProducts(`${PRODUCTS_API_URL}/category/${encodeURIComponent(categoryName)}`)
}
