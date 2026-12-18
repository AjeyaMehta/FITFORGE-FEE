import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext.jsx'
import { useProducts } from '../context/ProductsContext.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import Icon from '../components/Icon.jsx'
import './Wishlist.css'

export default function Wishlist({ user }) {
  const { saved } = useWishlist()
  const { status } = useProducts()
  const deals = saved.filter(product => product.discount).length
  const scope = user ? 'Saved to this account on this browser.' : 'Guest wishlist on this browser.'

  return (
    <main className="section page wishlist">
      <div className="wishlist-head">
        <SectionHead eyebrow="Your collection" title="My wishlist" text={scope} />
        <Link className="text-link" to="/shop">Browse shop <Icon name="arrow" /></Link>
      </div>
      {status !== 'success' ? <ProductGrid /> : saved.length ? (
        <>
          <p className="wish-summary" aria-live="polite">
            {saved.length} saved {saved.length === 1 ? 'item' : 'items'}
            {deals > 0 && <Link to="/shop/sale">{deals} on sale</Link>}
          </p>
          <ProductGrid items={saved} />
        </>
      ) : (
        <div className="wishlist-empty">
          <Icon name="heart" size={42} />
          <h3>Your wishlist is empty</h3>
          <p className="section-sub">Tap the heart on a product to save it here.</p>
          <Link className="btn btn-primary" to="/shop/top-picks">Explore top picks <Icon name="arrow" /></Link>
        </div>
      )}
    </main>
  )
}
