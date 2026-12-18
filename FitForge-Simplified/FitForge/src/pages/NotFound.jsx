import { Link } from 'react-router-dom'
import './NotFound.css'

export default function NotFound() {
  return (
    <main className="section page not-found">
      <p className="eyebrow">404</p>
      <h1>This page is off the rack.</h1>
      <p className="section-sub">The route you requested does not exist.</p>
      <Link className="btn btn-primary" to="/">
        Return Home
      </Link>
    </main>
  )
}
