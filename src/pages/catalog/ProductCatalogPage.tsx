import { ProductCatalogView } from './ProductCatalogView'
import { useProductCatalogViewModel } from './useProductCatalogViewModel'

export function ProductCatalogPage() {
  const catalog = useProductCatalogViewModel()

  return (
    <ProductCatalogView
      categories={catalog.categories}
      category={catalog.category}
      error={catalog.error}
      loading={catalog.loading}
      onCategoryChange={(category) => void catalog.handleCategoryChange(category)}
      onSearch={(query) => void catalog.handleSearch(query)}
      products={catalog.products}
      query={catalog.query}
    />
  )
}
