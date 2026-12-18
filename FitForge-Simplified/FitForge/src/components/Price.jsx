export default function Price({ product }) {
  return (
    <span className="price">
      <strong>${product.price.toFixed(2)}</strong>
      {product.originalPrice && <del>${product.originalPrice.toFixed(2)}</del>}
    </span>
  )
}
