import { useState } from 'react'
import Price from '../components/Price.jsx'
import { recordOrder, orderTotal, orderSavings } from '../orders.js'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import SectionHead from '../components/SectionHead.jsx'
import ProductStatus from '../components/ProductStatus.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useProducts } from '../context/ProductsContext.jsx'
import ProductImage from '../components/ProductImage.jsx'
import { useToast } from '../context/ToastContext.jsx'
import './Cart.css'

function CartItem({ item }) {
  const { changeQty, removeFromCart } = useCart()
  const label = item.size ? `${item.name} size ${item.size}` : item.name

  return (
    <li className="cart-item">
      <div className="cart-item-icon"><ProductImage product={item} /></div>
      <div className="cart-item-info">
        <p className="product-cat">{item.cat}</p>
        <h3>{item.name}{item.size && ` · Size ${item.size}`}</h3>
        <Price product={item} />
      </div>
      <div className="cart-qty">
        <button
          type="button"
          aria-label={`Decrease ${label} quantity`}
          onClick={() => changeQty(item.key, item.qty - 1)}
        >
          −
        </button>
        <span>{item.qty}</span>
        <button
          type="button"
          aria-label={`Increase ${label} quantity`}
          onClick={() => changeQty(item.key, item.qty + 1)}
        >
          +
        </button>
      </div>
      <strong className="cart-line">${(item.price * item.qty).toFixed(2)}</strong>
      <button
        className="cart-remove"
        type="button"
        onClick={() => removeFromCart(item.key)}
      >
        Remove
      </button>
    </li>
  )
}

export default function Cart({ owner }) {
  const { cart, cartCount: itemCount, clearCart } = useCart()
  const { status } = useProducts()
  const navigate = useNavigate()
  const notify = useToast()
  const [saveFailed, setSaveFailed] = useState(false)
  const receipt = useLocation().state?.receipt
  const total = orderTotal(cart)
  const savings = orderSavings(cart)

  function handleClear() {
    clearCart()
    notify({ message: 'Cart cleared' })
  }

  function handleCheckout() {
    const order = recordOrder(owner, cart)
    if (!order) {
      setSaveFailed(true)
      return
    }
    notify(null)
    clearCart()
    navigate('/cart', { replace: true, state: { receipt: { owner, itemCount, total, savings } } })
  }

  if (itemCount > 0 && status !== 'success') {
    return (
      <main className="section page">
        <SectionHead eyebrow="YOUR BAG" title="Cart" text="Your items are saved in this browser." />
        <ProductStatus />
      </main>
    )
  }

  if (itemCount === 0 && receipt?.owner === owner) {
    const itemLabel = receipt.itemCount === 1 ? 'item' : 'items'
    return (
      <main className="section page">
        <div role="status">
          <SectionHead
            eyebrow="YOUR ORDER"
            title="Demo order confirmed"
            text={`Your total for ${receipt.itemCount} ${itemLabel} is $${receipt.total}.`}
          />
        </div>
        {receipt.savings > 0 && <p className="sale-savings">You saved ${receipt.savings.toFixed(2)} on this order.</p>}
        <div className="cart-links">
          <Link className="btn btn-primary" to="/orders">View order history</Link>
          <Link className="btn btn-ghost" to="/shop">Continue shopping</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="section page">
      <SectionHead
        eyebrow="YOUR BAG"
        title="Cart"
        text="Review your gear, tweak quantities, and check out when you are ready."
      />

      {cart.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty.</p>
          <Link className="text-link" to="/orders">View order history</Link>
          <Link className="btn btn-primary" to="/shop">
            Shop Gear
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <ul className="cart-list">
            {cart.map(item => <CartItem key={item.key} item={item} />)}
          </ul>

          <aside className="cart-summary">
            <p className="eyebrow">ORDER</p>
            <h3>Summary</h3>
            <p className="cart-total-row">
              <span>Items</span>
              <span>{itemCount}</span>
            </p>
            {savings > 0 && (
              <p className="cart-total-row sale-savings">
                <span>You save</span>
                <span>${savings.toFixed(2)}</span>
              </p>
            )}
            <p className="cart-total-row cart-total">
              <span>Total</span>
              <strong>${total}</strong>
            </p>
            {saveFailed && (
              <p role="alert">Order couldn’t be saved. Check browser storage and retry. Your cart is unchanged.</p>
            )}
            <button className="btn btn-primary" type="button" onClick={handleCheckout}>
              Checkout
            </button>
            <button className="btn btn-ghost" type="button" onClick={handleClear}>
              Clear cart
            </button>
          </aside>
        </div>
      )}
    </main>
  )
}