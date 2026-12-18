import { createContext, useContext, useState } from 'react'
import { productsInOrder } from '../catalogue.js'
import { useProducts } from './ProductsContext.jsx'
import { useToast } from './ToastContext.jsx'

const WishlistContext = createContext(null)

function readIds(key) {
  try {
    const ids = JSON.parse(localStorage.getItem(key))
    if (Array.isArray(ids)) return [...new Set(ids.filter(Number.isSafeInteger))]
  } catch {
    // The wishlist can still be used in memory.
  }
  return []
}

export function WishlistProvider({ owner, children }) {
  const key = 'fitforge-wishlist-' + owner
  const [ids, setIds] = useState(() => readIds(key))
  const { products, status } = useProducts()
  const notify = useToast()
  const saved = productsInOrder(products, ids)

  function toggle(product) {
    const removing = ids.includes(product.id)
    const next = removing ? ids.filter(id => id !== product.id) : [product.id, ...ids]
    setIds(next)
    let message = removing ? 'Removed from wishlist' : 'Saved to wishlist'
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      message = 'Wishlist updated for this visit only'
    }
    notify({ message, item: product.name, wishlist: !removing })
  }

  const count = status === 'success' || status === 'empty' ? saved.length : ids.length
  return (
    <WishlistContext.Provider value={{ ids, saved, toggle, count }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  return useContext(WishlistContext)
}