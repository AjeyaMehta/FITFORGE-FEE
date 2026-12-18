import { createContext, useContext, useEffect, useState } from 'react'

const ProductsContext = createContext(null)

function isProduct(product) {
  if (!Number.isSafeInteger(product?.id)) return false

  const { name, cat, icon, sizes, price, originalPrice, discount } = product
  if (typeof name !== 'string' || typeof cat !== 'string' || typeof icon !== 'string') return false
  if (!Number.isFinite(price) || price < 0) return false

  if (sizes !== undefined) {
    if (!Array.isArray(sizes) || sizes.length === 0) return false
    if (!sizes.every(size => typeof size === 'string' && size.length > 0)) return false
  }

  if (originalPrice !== undefined && !Number.isFinite(originalPrice)) return false
  if (discount === undefined) return true

  return Number.isInteger(discount) && discount > 0 && discount < 100 && originalPrice > price
}

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      try {
        const response = await fetch('/api/products', { signal: controller.signal })
        if (!response.ok) throw new Error('Product request failed')

        const data = await response.json()
        if (!Array.isArray(data) || !data.every(isProduct)) {
          throw new Error('Invalid product data')
        }
        if (controller.signal.aborted) return

        setProducts(data)
        setStatus(data.length === 0 ? 'empty' : 'success')
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }

    loadProducts()
    return () => controller.abort()
  }, [attempt])

  function retry() {
    setStatus('loading')
    setAttempt((previous) => previous + 1)
  }

  return (
    <ProductsContext.Provider value={{ products, status, retry }}>
      {children}
    </ProductsContext.Provider>
  )
}

export function useProducts() {
  return useContext(ProductsContext)
}