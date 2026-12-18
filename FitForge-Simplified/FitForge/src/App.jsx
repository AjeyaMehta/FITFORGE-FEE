import { lazy, Suspense, useEffect, useState } from 'react'
import { ToastProvider, useToast } from './context/ToastContext.jsx'
import { Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import { getSession, logout, prepareAccounts } from './auth.js'
import { ProductsProvider } from './context/ProductsContext.jsx'
import { WishlistProvider } from './context/WishlistContext.jsx'
import { CartProvider } from './context/CartContext.jsx'

const Wishlist = lazy(() => import('./pages/Wishlist.jsx'))
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'))
const Shop = lazy(() => import('./pages/Shop.jsx'))
const Water = lazy(() => import('./pages/Water.jsx'))
const Orders = lazy(() => import('./pages/Orders.jsx'))
const Cart = lazy(() => import('./pages/Cart.jsx'))
const Calculators = lazy(() => import('./pages/Calculators.jsx'))
const Exercises = lazy(() => import('./pages/Exercises.jsx'))
const Routine = lazy(() => import('./pages/Routine.jsx'))
const Login = lazy(() => import('./pages/Login.jsx'))
const Signup = lazy(() => import('./pages/Signup.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function PageLoading() {
  return (
    <main className="section page">
      <p className="section-sub" role="status">Loading page…</p>
    </main>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <Site />
    </ToastProvider>
  )
}

function Site() {
  const notify = useToast()
  const { pathname } = useLocation()
  useEffect(() => {
    document.documentElement.scrollTop = 0
  }, [pathname])

  const [user, setUser] = useState(() => getSession())
  const owner = user ? 'account-' + user.email : 'guest'
  const [migrationError, setMigrationError] = useState(false)

  useEffect(() => {
    prepareAccounts().catch(() => setMigrationError(true))
  }, [])

  function handleLogout() {
    logout()
    setUser(null)
    notify({ message: 'Logged out' })
  }

  function handleAuth(session, message) {
    setUser(session)
    notify({ message })
  }

  return (
    <ProductsProvider>
      <CartProvider>
        <WishlistProvider key={owner} owner={owner}>
          <Navbar user={user} onLogout={handleLogout} />
          {migrationError && (
            <p role="alert">
              Saved demo accounts could not be upgraded. Enable browser storage and reload on localhost or HTTPS.
            </p>
          )}
          <Suspense fallback={<PageLoading />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/wishlist" element={<Wishlist user={user} />} />
              <Route path="/dashboard" element={<Dashboard key={owner} owner={owner} user={user} />} />
              <Route path="/shop/:collection?" element={<Shop />} />
              <Route path="/cart" element={<Cart key={owner} owner={owner} />} />
              <Route path="/water" element={<Water key={owner} owner={owner} />} />
              <Route path="/orders" element={<Orders key={owner} owner={owner} />} />
              <Route path="/calculators" element={<Calculators />} />
              <Route path="/exercises" element={<Exercises />} />
              <Route path="/routine" element={<Routine />} />
              <Route path="/login" element={<Login user={user} onAuth={handleAuth} />} />
              <Route path="/signup" element={<Signup user={user} onAuth={handleAuth} />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <Footer />
        </WishlistProvider>
      </CartProvider>
    </ProductsProvider>
  )
}
