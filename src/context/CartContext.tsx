import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Product } from '../data/products'

export type CartLine = { productId: string; quantity: number }
type CartContextValue = {
  items: CartLine[]
  add: (product: Product, quantity?: number) => void
  setQuantity: (productId: string, quantity: number) => void
  remove: (productId: string) => void
  clear: () => void
  count: number
}

const CartContext = createContext<CartContextValue | null>(null)
const STORAGE_KEY = 'aurelle-cart-v1'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as CartLine[] }
    catch { return [] }
  })

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)) }, [items])

  const value = useMemo<CartContextValue>(() => ({
    items,
    add: (product, quantity = 1) => setItems(current => {
      const existing = current.find(line => line.productId === product.id)
      return existing
        ? current.map(line => line.productId === product.id ? { ...line, quantity: line.quantity + quantity } : line)
        : [...current, { productId: product.id, quantity }]
    }),
    setQuantity: (productId, quantity) => setItems(current =>
      quantity < 1 ? current.filter(line => line.productId !== productId)
        : current.map(line => line.productId === productId ? { ...line, quantity } : line)),
    remove: productId => setItems(current => current.filter(line => line.productId !== productId)),
    clear: () => setItems([]),
    count: items.reduce((sum, line) => sum + line.quantity, 0)
  }), [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
