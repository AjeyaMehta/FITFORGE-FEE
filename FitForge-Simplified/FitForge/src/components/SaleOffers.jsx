import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import ProductImage from './ProductImage.jsx'
import Price from './Price.jsx'
import './SaleOffers.css'

const sessionKey = 'fitforge-featured-sale'
let shown = false

function hasSeenOffers() {
  try {
    return shown || sessionStorage.getItem(sessionKey) === 'seen'
  } catch {
    return shown
  }
}

function rememberOffers() {
  shown = true
  try {
    sessionStorage.setItem(sessionKey, 'seen')
  } catch {
    // The in-memory flag still prevents repeat popups during navigation.
  }
}

export default function SaleOffers({ deals }) {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const trigger = useRef(null)
  const panel = useRef(null)
  const manual = useRef(false)
  const product = deals[index] || deals[0]

  useEffect(() => {
    if (!product || hasSeenOffers()) return
    const timer = setTimeout(() => {
      if (window.scrollY > 100 || document.querySelector('dialog[open], .toast') || document.hidden) return
      rememberOffers()
      setOpen(true)
    }, 2400)
    return () => clearTimeout(timer)
  }, [product, open])

  function close() {
    setOpen(false)
    if (manual.current) trigger.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!open) return
    if (manual.current) panel.current?.focus({ preventScroll: true })
    function onKey(event) {
      if (event.key === 'Escape') close()
    }
    function onOutside(event) {
      if (!panel.current?.contains(event.target) && !trigger.current?.contains(event.target)) {
        setOpen(false)
      }
    }
    function onScroll() {
      if (!manual.current && window.scrollY > 100) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onOutside)
    document.addEventListener('focusin', onOutside)
    window.addEventListener('scroll', onScroll)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onOutside)
      document.removeEventListener('focusin', onOutside)
      window.removeEventListener('scroll', onScroll)
    }
  }, [open])

  if (!product) return null
  const best = Math.max(...deals.map(deal => deal.discount))
  return (
    <>
      <button ref={trigger} className="offer-trigger" aria-expanded={open}
        aria-controls={open ? 'sale-panel' : undefined}
        onClick={() => {
          rememberOffers()
          manual.current = true
          setOpen(!open)
        }}>
        <Icon name="tag" size={17} /> View offers
      </button>
      {open && (
        <section className="sale-panel" id="sale-panel" aria-label="Featured sale"
          tabIndex={-1} ref={panel}>
          <div className="sale-header">
            <span><Icon name="tag" size={16} /> Featured sale</span>
            <button aria-label="Close offers" onClick={close}><Icon name="close" /></button>
          </div>
          <h2>Up to <span>{best}% off</span></h2>
          <div className="deal" aria-live="polite" aria-atomic="true">
            <ProductImage product={product} />
            <div>
              <span>{product.discount}% off</span>
              <h3>{product.name}</h3>
              <Price product={product} />
            </div>
          </div>
          <div className="sale-actions">
            <Link className="btn btn-primary" to="/shop/sale">Shop sale <Icon name="arrow" size={17} /></Link>
            {deals.length > 1 && (
              <div className="deal-nav">
                <button aria-label="Previous offer" onClick={() => setIndex((index + deals.length - 1) % deals.length)}>
                  <Icon name="arrow" size={17} />
                </button>
                <span>{index + 1} / {deals.length}</span>
                <button aria-label="Next offer" onClick={() => setIndex((index + 1) % deals.length)}>
                  <Icon name="arrow" size={17} />
                </button>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  )
}
