import { lineKey } from '../cartStorage.js'
import { Link } from 'react-router-dom'
import SectionHead from '../components/SectionHead.jsx'
import Icon from '../components/Icon.jsx'
import ProductImage from '../components/ProductImage.jsx'
import { countItems, readOrders, orderTotal, orderSavings } from '../orders.js'
import './Orders.css'

function Order({ order, latest }) {
  const { id, created, items } = order
  const savings = orderSavings(items)
  const count = countItems(items)
  const date = new Date(created).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })

  return (
    <details className="order" open={latest}>
      <summary>
        <span className="order-icon"><Icon name="box" size={24} /></span>
        <span className="order-name">
          <strong>{id}</strong>
          <time dateTime={created}>{date}</time>
        </span>
        <span className="order-price">
          <strong>${orderTotal(items)}</strong>
          <span>{count} {count === 1 ? 'item' : 'items'}</span>
        </span>
        <Icon name="down" />
      </summary>
      <ul>
        {items.map(item => (
          <li key={lineKey(item)}>
            <ProductImage product={item} />
            <div>
              <strong>{item.name}{item.size && ` · Size ${item.size}`}</strong>
              <p>{item.qty} × ${item.price.toFixed(2)}</p>
            </div>
            <strong>${(item.qty * item.price).toFixed(2)}</strong>
          </li>
        ))}
      </ul>
      {savings > 0 && <p className="sale-savings">You saved ${savings.toFixed(2)}</p>}
    </details>
  )
}

export default function Orders({ owner }) {
  const orders = readOrders(owner)
  const scope = owner === 'guest' ? 'Guest orders' : 'Your account’s orders'

  return (
    <main className="section page">
      <SectionHead eyebrow="The shop" title="Order history"
        text={scope + ' on this browser. Demo purchases only. No payments were taken.'} />
      {orders === null && (
        <p role="alert">We couldn’t read your orders. Check browser storage and reload.</p>
      )}
      {orders?.length === 0 && (
        <div className="order-empty">
          <Icon name="box" size={42} />
          <h3>No orders yet</h3>
          <p>Your first order will appear here after checkout.</p>
          <Link className="btn btn-primary" to="/shop">Shop Gear <Icon name="arrow" /></Link>
        </div>
      )}
      {orders?.length > 0 && (
        <div className="orders">
          {orders.map((order, i) => <Order key={order.id} order={order} latest={i === 0} />)}
        </div>
      )}
    </main>
  )
}