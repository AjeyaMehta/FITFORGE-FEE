import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../auth.js'
import AuthCard from '../components/AuthCard.jsx'
import SectionHead from '../components/SectionHead.jsx'
import './Auth.css'

export default function Login({ user, onAuth }) {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (busy) return
    const form = new FormData(event.target)

    setError('')
    setBusy(true)
    try {
      const session = await login({
        email: form.get('email'),
        password: form.get('password'),
      })
      onAuth(session, 'Welcome back!')
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthCard user={user}>
      <SectionHead
        eyebrow="WELCOME BACK"
        title="Log in"
        text="Use the demo account you created in this browser."
      />

      <form className="calc-form" onSubmit={handleSubmit}>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>
        {error ? <p className="auth-error" role="alert">{error}</p> : null}
        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? 'Logging in…' : 'Log in'}
        </button>
      </form>

      <p className="auth-switch">
        New here? <Link to="/signup">Create an account</Link>
      </p>
    </AuthCard>
  )
}
