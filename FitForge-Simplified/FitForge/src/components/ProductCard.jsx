import { useRef, useState } from 'react'
import { useWishlist } from '../context/WishlistContext.jsx'
import Price from './Price.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import Icon from './Icon.jsx'
import ProductImage from './ProductImage.jsx'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const notify = useToast()
  const preview = useRef(null)
  const [size, setSize] = useState('')
  const { id, name, cat, discount, description, sizes } = product

  const { ids, toggle } = useWishlist()
  const wished = ids.includes(id)

  function heart(inPreview) {
    const label = wished ? 'Remove from wishlist' : 'Save to wishlist'
    return (
      <button type="button" className="wish-button" aria-pressed={wished} title={label}
        aria-label={label + ' · ' + name}
        onClick={() => {
          if (inPreview) preview.current.close()
          toggle(product)
        }}>
        <Icon name="heart" size={19} />
      </button>
    )
  }

  function openPreview() {
    setSize('')
    preview.current.showModal()
  }

  function add() {
    if (sizes && !sizes.includes(size)) return
    if (preview.current.open) preview.current.close()
    addToCart(id, size || undefined)
    notify({ message: 'Added to cart', item: size ? name + ' · Size ' + size : name, cart: true })
  }

  function details(expanded) {
    const chooseSize = sizes && !expanded
    return (
      <div className="product-info">
        <p className="product-cat">{cat}</p>
        <h3>{name}</h3>
        {expanded && description && <p className="product-description">{description}</p>}
        {expanded && sizes && (
          <fieldset className="sizes">
            <legend>Choose size</legend>
            {sizes.map(option => (
              <button key={option} aria-pressed={size === option} onClick={() => setSize(option)}>
                {option}
              </button>
            ))}
          </fieldset>
        )}
        <div className="product-footer">
          <Price product={product} />
          <button className="add-btn" onClick={chooseSize ? openPreview : add}
            disabled={Boolean(expanded && sizes && !size)}>
            <Icon name={chooseSize ? 'arrow' : 'plus'} size={16} />
            {chooseSize ? 'Select size' : 'Add to Cart'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <article className={sizes ? 'product-card apparel' : 'product-card'}>
      {heart(false)}
      <button type="button" className="product-icon" aria-label={`Quick view ${name}`}
        aria-haspopup="dialog" onClick={openPreview}>
        <ProductImage product={product} />
        {discount && <span className="sale-badge">{discount}% off</span>}
      </button>
      {details(false)}
      <dialog ref={preview} className="quick-view" aria-label={`Quick view ${name}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) preview.current.close()
        }}>
        <div>
          {heart(true)}
          <button className="close-preview" aria-label="Close quick view" onClick={() => preview.current.close()}>
            <Icon name="close" />
          </button>
          <ProductImage product={product} />
          {discount && <span className="sale-badge">{discount}% off</span>}
          {details(true)}
        </div>
      </dialog>
    </article>
  )
}
