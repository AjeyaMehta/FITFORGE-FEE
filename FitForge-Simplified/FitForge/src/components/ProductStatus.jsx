import { useProducts } from '../context/ProductsContext.jsx'

export default function ProductStatus() {
  const { status, retry } = useProducts()

  if (status === 'loading') {
    return <p className="section-sub" role="status">Loading products…</p>
  }

  const failed = status === 'error'
  return (
    <div className="product-status">
      <p className="section-sub" role={failed ? 'alert' : 'status'}>
        {failed ? 'We couldn’t load the products.' : 'No products are available right now.'}
      </p>
      <button type="button" className="btn btn-primary" onClick={retry}>
        Retry
      </button>
    </div>
  )
}
