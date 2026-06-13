'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { Product, Material, Size } from '@/lib/mock-data'

export interface CartItem {
  id: string
  product: Product
  material: Material
  size: Size
  quantity: number
  price: number
  shopifyVariantId?: string
}

interface CartContextType {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product, material: Material, size: Size) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  openCart: () => void
  closeCart: () => void
  total: number
  count: number
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const addItem = (product: Product, material: Material, size: Size) => {
    const id = `${product.id}-${material.id}-${size.id}`
    const price = product.basePrice + material.priceModifier + size.priceModifier
    setItems(prev => {
      const existing = prev.find(i => i.id === id)
      if (existing) return prev.map(i => i.id === id ? { ...i, quantity: i.quantity + 1 } : i)
      return [...prev, { id, product, material, size, quantity: 1, price, shopifyVariantId: product.shopifyVariantId }]
    })
    setIsOpen(true)
  }

  const removeItem = (id: string) => setItems(prev => prev.filter(i => i.id !== id))

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return removeItem(id)
    setItems(prev => prev.map(i => i.id === id ? { ...i, quantity } : i))
  }

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const count = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <CartContext.Provider value={{
      items, isOpen, addItem, removeItem, updateQuantity,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      total, count,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
