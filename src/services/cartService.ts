import type { Product } from '../types/product'

const CART_STORAGE_KEY = 'dj-world-cart'

export interface CartItem {
  product: Product
  quantity: number
}

export function getCart(): CartItem[] {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const savedCart = window.localStorage.getItem(CART_STORAGE_KEY)
    return savedCart ? (JSON.parse(savedCart) as CartItem[]) : []
  } catch {
    return []
  }
}

export function addToCart(product: Product): CartItem[] {
  const cart = getCart()
  const matchingItem = cart.find((item) => item.product.id === product.id)
  const nextCart = matchingItem
    ? cart.map((item) =>
        item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
      )
    : [...cart, { product, quantity: 1 }]

  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextCart))
  return nextCart
}

export function getCartItemCount(cart: CartItem[]): number {
  return cart.reduce((total, item) => total + item.quantity, 0)
}
