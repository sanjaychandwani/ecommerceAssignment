import React, { useEffect, useState } from 'react'
import type { Product } from '../services/api'

export type CartItem = {
  product: Product
  quantity: number
}

export type CartContextValue = {
  items: CartItem[]
  addItem: (p: Product) => void
  removeItem: (id: number) => void
  total: number
  count: number
}

const defaultValue: CartContextValue = {
  items: [],
  addItem: () => { },
  removeItem: () => { },
  total: 0,
  count: 0,
}

export const CartContext = React.createContext<CartContextValue>(defaultValue)

type Props = { children: React.ReactNode }

export function CartProvider({ children }: Props) {
  // Simple state initialization with lazy loading from local storage
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('cart')
      return saved ? JSON.parse(saved) : []
    } catch (error) {
      console.error('Failed to load cart from local storage', error)
      return []
    }
  })

  // Save to local storage whenever items change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items))
  }, [items])

  const addItem = (product: Product) => {
    const existingItem = items.find((item) => item.product.id === product.id)
    if (existingItem) {
      // Increment quantity
      const updatedItems = items.map((item) => {
        if (item.product.id === product.id) {
          return { ...item, quantity: item.quantity + 1 }
        }
        return item
      })
      setItems(updatedItems)
    } else {
      // Add new item
      setItems([...items, { product, quantity: 1 }])
    }
  }

  const removeItem = (id: number) => {
    const updatedItems = items.filter((item) => item.product.id !== id)
    setItems(updatedItems)
  }

  // Calculate total and count directly
  let total = 0
  let count = 0
  for (const item of items) {
    total += item.product.price * item.quantity
    count += item.quantity
  }

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, total, count }}>
      {children}
    </CartContext.Provider>
  )
}
