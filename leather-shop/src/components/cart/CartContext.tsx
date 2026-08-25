"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"

export type CartItem = {
  id: string
  slug: string
  name: string
  price: number
  image?: string
  qty: number
  size?: string
  color?: string
}

export type FavItem = {
  id: string
  slug: string
  name: string
  price: number
  image?: string
}

type Store = {
  cart: CartItem[]
  favorites: FavItem[]
  cartCount: number
  cartTotal: number
  addToCart: (item: Omit<CartItem, "qty"> & { qty?: number }) => void
  removeFromCart: (id: string, size?: string, color?: string) => void
  updateQty: (id: string, size: string | undefined, color: string | undefined, delta: number) => void
  clearCart: () => void
  toggleFavorite: (item: FavItem) => void
  isFavorite: (id: string) => boolean
}

const CartContext = createContext<Store | null>(null)

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [favorites, setFavorites] = useState<FavItem[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setCart(read("nova-cart", []))
    setFavorites(read("nova-favorites", []))
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) localStorage.setItem("nova-cart", JSON.stringify(cart))
  }, [cart, hydrated])

  useEffect(() => {
    if (hydrated) localStorage.setItem("nova-favorites", JSON.stringify(favorites))
  }, [favorites, hydrated])

  const addToCart: Store["addToCart"] = (item) => {
    setCart((prev) => {
      const existing = prev.find(
        (c) => c.id === item.id && (c.size ?? "") === (item.size ?? "") && (c.color ?? "") === (item.color ?? "")
      )
      if (existing) {
        return prev.map((c) =>
          c === existing ? { ...c, qty: c.qty + (item.qty ?? 1) } : c
        )
      }
      return [...prev, { ...item, qty: item.qty ?? 1 }]
    })
  }

  const removeFromCart: Store["removeFromCart"] = (id, size, color) => {
    setCart((prev) => prev.filter((c) => !(c.id === id && (c.size ?? "") === (size ?? "") && (c.color ?? "") === (color ?? ""))))
  }

  const updateQty: Store["updateQty"] = (id, size, color, delta) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.id === id && (c.size ?? "") === (size ?? "") && (c.color ?? "") === (color ?? "")
            ? { ...c, qty: Math.max(1, c.qty + delta) }
            : c
        )
        .filter((c) => c.qty > 0)
    )
  }

  const clearCart = () => setCart([])

  const toggleFavorite: Store["toggleFavorite"] = (item) => {
    setFavorites((prev) =>
      prev.some((f) => f.id === item.id) ? prev.filter((f) => f.id !== item.id) : [...prev, item]
    )
  }

  const isFavorite = (id: string) => favorites.some((f) => f.id === id)

  const value = useMemo<Store>(
    () => ({
      cart,
      favorites,
      cartCount: cart.reduce((n, c) => n + c.qty, 0),
      cartTotal: cart.reduce((n, c) => n + c.price * c.qty, 0),
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleFavorite,
      isFavorite,
    }),
    [cart, favorites]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}