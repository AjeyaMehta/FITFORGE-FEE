import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import Icon from './Icon.jsx'
import './Navbar.css'

function ThemeSwitch() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')
  const label = light ? 'Switch to dark mode' : 'Switch to light mode'

  function toggle() {
    const next = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    setLight(!light)
    try {
      localStorage.setItem('fitforge-theme', next)
    } catch {
      // Still allow switching for this visit.
    }
  }

  return (
    <button type="button" className="theme-switch" aria-label={label} title={label} onClick={toggle}>
      <Icon name={light ? 'moon' : 'sun'} />
    </button>
  )
}

export default function Navbar({ user, onLogout }) {
  const { count } = useWishlist()
  const { cartCount } = useCart()

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="logo" aria-label="FitForge home">
          <img src="/mark.svg" width="36" height="32" alt="" />
          <span>FIT<em>FORGE</em></span>
        </Link>
        <nav className="main-nav" aria-label="Main">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/calculators">Calculators</NavLink>
          <NavLink to="/exercises">Exercises</NavLink>
          <NavLink to="/routine">Routine</NavLink>
          <NavLink to="/water" title="Water tracker">Water</NavLink>
          <NavLink to="/orders" title="Order history">Orders</NavLink>
        </nav>
        <div className="nav-actions">
          <ThemeSwitch />
          {user ? (
            <>
              <Link to="/dashboard" className="nav-user">{user.name}</Link>
              <button className="logout-btn" type="button" onClick={onLogout}>Log out</button>
            </>
          ) : (
            <>
              <NavLink to="/login">Log in</NavLink>
              <NavLink to="/signup" className="nav-signup">Sign up</NavLink>
            </>
          )}
          <NavLink to="/wishlist" className="wishlist-count" title="My wishlist" aria-label={`Wishlist ${count}`}>
            <Icon name="heart" size={22} />
            {count > 0 && <span key={count}>{count}</span>}
          </NavLink>
          <Link to="/cart" className="cart-count" aria-label={`Cart ${cartCount}`}>
            <Icon name="cart" size={23} />
            <span key={cartCount}>{cartCount}</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
