import { ProductCard } from '../../components/catalog/ProductCard'
import type { Product } from '../../types/product'
import './ProductCatalog.css'

export interface ProductCatalogViewProps {
  query: string
  category: string | null
  categories: string[]
  products: Product[]
  loading: boolean
  error: string | null
  onSearch: (query: string) => void
  onCategoryChange: (category: string | null) => void
}

export function ProductCatalogView({
  query,
  category,
  categories,
  products,
  loading,
  error,
  onSearch,
  onCategoryChange,
}: ProductCatalogViewProps) {
  return (
    <main aria-label="Product catalog" className="product-catalog">
      <header className="product-catalog__header">
        <section className="product-catalog__hero">
          <p>Wholesale marketplace</p>
          <h1>Source smarter. Stock better.</h1>
          <span>Discover quality products and competitive prices from one trusted marketplace.</span>
        </section>
        <div className="product-catalog__intro">
          <p className="product-catalog__eyebrow">Browse our collection</p>
          <h2>Product catalog</h2>
        </div>
        <div className="product-catalog__search-wrap">
          <input
            aria-label="Search products"
            className="product-catalog__search"
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search products"
            type="search"
            value={query}
          />
        </div>

        <nav aria-label="Product categories" className="product-catalog__filters">
          <button
            aria-pressed={category === null}
            className={`product-catalog__filter${category === null ? ' product-catalog__filter--active' : ''}`}
            onClick={() => onCategoryChange(null)}
            type="button"
          >
            All products
          </button>
          {categories.map((categoryName) => (
            <button
              aria-pressed={category === categoryName}
              className={`product-catalog__filter${category === categoryName ? ' product-catalog__filter--active' : ''}`}
              key={categoryName}
              onClick={() => onCategoryChange(categoryName)}
              type="button"
            >
              {categoryName}
            </button>
          ))}
        </nav>
      </header>

      {loading && <p role="status">Loading products…</p>}
      {error && <p className="product-catalog__error" role="alert">{error}</p>}

      {!loading && !error && (
        <section aria-label="Products" className="product-catalog__grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      )}
    </main>
  )
}
