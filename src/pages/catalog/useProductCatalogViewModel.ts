import { useCallback, useEffect, useState } from 'react'
import type { Product } from '../../types/product'
import {
  fetchCatalogProducts,
  getProductCategories,
} from './ProductCatalogModel'

export interface ProductCatalogViewModel {
  query: string
  category: string | null
  categories: string[]
  products: Product[]
  loading: boolean
  error: string | null
  handleSearch: (query: string) => Promise<void>
  handleCategoryChange: (category: string | null) => Promise<void>
}

export function useProductCatalogViewModel(): ProductCatalogViewModel {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadProducts = useCallback(async (nextQuery: string, nextCategory: string | null) => {
    setLoading(true)
    setError(null)

    try {
      const nextProducts = await fetchCatalogProducts({
        category: nextCategory,
        query: nextQuery,
      })

      setProducts(nextProducts)
      if (!nextCategory) {
        setCategories(getProductCategories(nextProducts))
      }
    } catch (requestError) {
      setProducts([])
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Unable to load products. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadProducts('', null)
  }, [loadProducts])

  const handleSearch = useCallback(
    async (nextQuery: string) => {
      setQuery(nextQuery)
      await loadProducts(nextQuery.trim(), category)
    },
    [category, loadProducts],
  )

  const handleCategoryChange = useCallback(
    async (nextCategory: string | null) => {
      setCategory(nextCategory)
      await loadProducts(query.trim(), nextCategory)
    },
    [loadProducts, query],
  )

  return {
    query,
    category,
    categories,
    products,
    loading,
    error,
    handleSearch,
    handleCategoryChange,
  }
}
