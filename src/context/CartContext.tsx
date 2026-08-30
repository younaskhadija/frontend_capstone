import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { addToCart, getCart, getCartItemCount, type CartItem } from '../services/cartService'
import type { Product } from '../types/product'

interface CartContextValue {
  cart: CartItem[]
  itemCount: number
  addProduct: (product: Product) => void
}

const CartContext = createContext<CartContextValue | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(getCart)

  function addProduct(product: Product) {
    setCart(addToCart(product))
  }

  const value = useMemo(
    () => ({ addProduct, cart, itemCount: getCartItemCount(cart) }),
    [cart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart must be used within a CartProvider.')
  }

  return context
}
