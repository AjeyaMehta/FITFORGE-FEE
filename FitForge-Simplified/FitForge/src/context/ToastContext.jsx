import { createContext, useContext, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import './Toast.css'

const ToastContext = createContext(null)

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }) {
  const [notice, setNotice] = useState(null)
  const { pathname } = useLocation()

  useEffect(() => {
    if (pathname === '/cart' || pathname === '/wishlist') {
      setNotice(current => current?.cart || current?.wishlist ? null : current)
    }
  }, [pathname])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 3500)
    function onKey(event) {
      if (event.key === 'Escape') setNotice(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [notice])

  return (
    <ToastContext.Provider value={setNotice}>
      {children}
      <div aria-live="polite" aria-atomic="true">
        {notice && (
          <div className="toast">
            <span className="toast-check"><Icon name="check" size={17} /></span>
            <div>
              <strong>{notice.message}</strong>
              {notice.item && <p>{notice.item}</p>}
            </div>
            {notice.wishlist && pathname !== '/wishlist' && <Link to="/wishlist" onClick={() => setNotice(null)}>View list</Link>}
            {notice.cart && <Link to="/cart" onClick={() => setNotice(null)}>View cart</Link>}
            <button type="button" aria-label="Dismiss notification" onClick={() => setNotice(null)}>
              <Icon name="close" />
            </button>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  )
}
