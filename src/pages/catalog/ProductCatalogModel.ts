import {
  fetchProducts,
  fetchProductsByCategory,
  searchProducts,
} from '../../services/productService'
import type { Product } from '../../types/product'

export interface ProductCatalogFilters {
  query: string
  category: string | null
}

export function getProductCategories(products: Product[]): string[] {
  return [...new Set(products.map((product) => product.category))].sort()
}

function matchesQuery(product: Product, query: string): boolean {
  const normalizedQuery = query.toLocaleLowerCase()

  return (
    product.title.toLocaleLowerCase().includes(normalizedQuery) ||
    product.description.toLocaleLowerCase().includes(normalizedQuery)
  )
}

export async function fetchCatalogProducts({
  query,
  category,
}: ProductCatalogFilters): Promise<Product[]> {
  const normalizedQuery = query.trim()
  const response = category
    ? await fetchProductsByCategory(category)
    : normalizedQuery
      ? await searchProducts(normalizedQuery)
      : await fetchProducts()

  return category && normalizedQuery
    ? response.products.filter((product) => matchesQuery(product, normalizedQuery))
    : response.products
}
