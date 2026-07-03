"use client"

import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { getCartCount } from "@/app/actions/cart"

type CartContextValue = {
  count: number
  refresh: () => Promise<void>
  setCount: (n: number) => void
}

const CartContext = createContext<CartContextValue>({
  count: 0,
  refresh: async () => {},
  setCount: () => {},
})

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0)

  const refresh = useCallback(async () => {
    try {
      const c = await getCartCount()
      setCount(c)
    } catch {
      setCount(0)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  return <CartContext.Provider value={{ count, refresh, setCount }}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}
