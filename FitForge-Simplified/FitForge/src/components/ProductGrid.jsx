import { useProducts } from '../context/ProductsContext.jsx'
import './ProductGrid.css'
import ProductCard from './ProductCard.jsx'
import ProductStatus from './ProductStatus.jsx'

export default function ProductGrid({ items, limit }) {
  const { products, status } = useProducts()
  if (status !== 'success') return <ProductStatus />

  const selection = items ?? products
  const visibleProducts = limit ? selection.slice(0, limit) : selection
  return (
    <div className="product-grid">
      {visibleProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
