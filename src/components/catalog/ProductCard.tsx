import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { addToWishlist } from '../../services/firebaseService'
import type { Product } from '../../types/product'

export interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { user } = useAuth()
  const { addProduct } = useCart()
  const navigate = useNavigate()
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  async function handleAddToWishlist() {
    if (!user) {
      navigate('/login')
      return
    }

    setIsSaving(true)
    setSaveError(null)

    try {
      await addToWishlist(user.uid, product)
    } catch {
      setSaveError('Unable to save this product. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        {product.discountPercentage > 0 && (
          <span className="product-card__badge">-{Math.round(product.discountPercentage)}%</span>
        )}
        <img alt="" className="product-card__image" loading="lazy" src={product.thumbnail} />
      </div>
      <div className="product-card__content">
        <p className="product-card__category">{product.category}</p>
        <h2 className="product-card__title">{product.title}</h2>
        <p className="product-card__price">${product.price.toFixed(2)}</p>
        <button
          className="product-card__cart-button"
          onClick={() => addProduct(product)}
          type="button"
        >
          Add to cart
        </button>
        <button
          className="product-card__wishlist-button"
          disabled={isSaving}
          onClick={() => void handleAddToWishlist()}
          type="button"
        >
          {isSaving ? 'Saving…' : 'Add to wishlist'}
        </button>
        {saveError && <p className="product-card__error" role="alert">{saveError}</p>}
      </div>
    </article>
  )
}
