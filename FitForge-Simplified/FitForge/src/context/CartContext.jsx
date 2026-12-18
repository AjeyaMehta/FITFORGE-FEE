import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { countItems } from '../orders.js'
import { lineKey, readCart, saveCart } from '../cartStorage.js'
import { useToast } from './ToastContext.jsx'
import { useProducts } from './ProductsContext.jsx'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { products, status } = useProducts()
  const notify = useToast()
  const [items, setItems] = useState(readCart)

  // Restore quantities from the browser and use current prices from the API.
  const cart = useMemo(() => {
    const catalogue = new Map(products.map((product) => [product.id, product]))
    const lines = []
    for (const item of items) {
      const product = catalogue.get(item.id)
      if (!product) continue

      const validSize = product.sizes ? product.sizes.includes(item.size) : !item.size
      if (validSize) lines.push({ ...product, ...item, key: lineKey(item) })
    }
    return lines
  }, [products, items])

  useEffect(() => {
    // A pending or failed request must not erase the saved cart.
    if (status === 'success') saveCart(cart)
  }, [cart, status])

  function addToCart(id, size) {
    const key = lineKey({ id, size })
    setItems((current) => {
      if (current.some((item) => lineKey(item) === key)) {
        return current.map((item) =>
          lineKey(item) === key ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...current, { id, size, qty: 1 }]
    })
  }

  function removeFromCart(key) {
    const product = cart.find(item => item.key === key)
    if (product) notify({ message: 'Removed from cart', item: product.name })
    setItems((current) => current.filter((item) => lineKey(item) !== key))
  }

  function changeQty(key, qty) {
    if (qty < 1) {
      removeFromCart(key)
      return
    }
    setItems((current) =>
      current.map((item) => (lineKey(item) === key ? { ...item, qty } : item))
    )
  }

  function clearCart() {
    setItems([])
  }

  const cartCount = countItems(status === 'success' ? cart : items)

  return (
    <CartContext.Provider
      value={{ cart, cartCount, addToCart, changeQty, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}