const CART_KEY = 'fitforge-cart'

// A product in two sizes occupies two separate lines.
export function lineKey(item) {
  return item.id + ':' + (item.size || '')
}

export function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || '[]')
    if (!Array.isArray(saved)) return []

    const cart = new Map()
    for (const item of saved) {
      if (Number.isSafeInteger(item?.id) && Number.isSafeInteger(item.qty) && item.qty > 0) {
        const size = typeof item.size === 'string' ? item.size : undefined
        cart.set(lineKey({ id: item.id, size }), { id: item.id, size, qty: item.qty })
      }
    }
    return [...cart.values()]
  } catch {
    return []
  }
}

export function saveCart(cart) {
  try {
    const items = cart.map(({ id, size, qty }) => ({ id, size, qty }))
    localStorage.setItem(CART_KEY, JSON.stringify(items))
  } catch {
    // Shopping can continue in memory if browser storage is unavailable.
  }
}
