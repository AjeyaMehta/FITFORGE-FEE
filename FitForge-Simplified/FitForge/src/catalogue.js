export const collections = [
  { path: 'all', title: 'All products' },
  { path: 'sale', title: 'Sale' },
  { path: 'equipment', title: 'Equipment' },
  { path: 'gym-wear', title: 'Gym Wear' },
  { path: 'men', title: 'Men' },
  { path: 'women', title: 'Women' },
  { path: 'compression', title: 'Compression Wear' },
  { path: 'top-picks', title: 'Top Picks' },
]

export function productsInOrder(products, ids) {
  return ids.map(id => products.find(product => product.id === id)).filter(Boolean)
}

export function selectProducts(products, collection) {
  switch (collection) {
    case 'sale': return products.filter(product => product.discount)
    case 'equipment': return products.filter(product => !product.sizes)
    case 'gym-wear': return products.filter(product => product.sizes)
    case 'men': return products.filter(product => product.group === 'Men')
    case 'women': return products.filter(product => product.group === 'Women')
    case 'compression': return products.filter(product => product.compression)
    case 'top-picks': {
      const curated = [21, 7, 18, 6, 8, 13, 5, 20]
      return productsInOrder(products, curated)
    }
    default: return products
  }
}