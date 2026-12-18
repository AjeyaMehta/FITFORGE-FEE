// Each catalogue sheet has four columns and three rows.
export default function ProductImage({ product }) {
  const apparel = product.id >= 13 && product.id <= 24
  const index = product.id - (apparel ? 13 : 1)
  if (index < 0 || index >= 12) return <span aria-hidden="true">{product.icon}</span>

  const x = (index % 4) * 100 / 3
  const y = Math.floor(index / 4) * 50
  return (
    <span className={apparel ? 'product-image garment' : 'product-image'} aria-hidden="true"
      style={{ backgroundPosition: `${x}% ${y}%` }} />
  )
}
