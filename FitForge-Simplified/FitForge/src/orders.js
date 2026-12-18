const keyFor = (owner) => 'fitforge-orders-' + owner

function validItem(item) {
  return Number.isSafeInteger(item?.id) && (item.size === undefined || typeof item.size === 'string') && typeof item.name === 'string' &&
    Number.isFinite(item.price) && item.price >= 0 && Number.isSafeInteger(item.qty) && item.qty > 0
}

function validOrder(order) {
  return typeof order?.id === 'string' && Number.isFinite(Date.parse(order.created)) &&
    Array.isArray(order.items) && order.items.length > 0 && order.items.every(validItem)
}

export function readOrders(owner) {
  try {
    const orders = JSON.parse(localStorage.getItem(keyFor(owner)) ?? '[]')
    if (Array.isArray(orders) && orders.every(validOrder)) return orders
  } catch {
    // Return a separate error state so failed reads never overwrite old orders.
  }
  return null
}

export function countItems(items) {
  return items.reduce((sum, item) => sum + item.qty, 0)
}

export function orderTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2)
}

export function orderSavings(items) {
  const cents = items.reduce((sum, item) => {
    if (!Number.isFinite(item.originalPrice)) return sum
    const savedPerUnit = Math.round((item.originalPrice - item.price) * 100)
    return sum + savedPerUnit * item.qty
  }, 0)
  return cents / 100
}

export function recordOrder(owner, cart) {
  const previous = readOrders(owner)
  if (!previous || !cart.length) return null
  const order = {
    id: 'FF-' + Date.now().toString(36).toUpperCase(),
    created: new Date().toISOString(),
    items: cart.map(({ id, name, price, originalPrice, qty, icon, size }) => ({ id, name, price, originalPrice, qty, icon, size })),
  }
  try {
    localStorage.setItem(keyFor(owner), JSON.stringify([order, ...previous]))
    return order
  } catch {
    return null
  }
}