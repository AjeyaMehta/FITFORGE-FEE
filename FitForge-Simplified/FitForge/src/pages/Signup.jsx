import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signup } from '../auth.js'
import AuthCard from '../components/AuthCard.jsx'
import SectionHead from '../components/SectionHead.jsx'
import './Auth.css'

export default function Signup({ user, onAuth }) {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (busy) return
    const form = new FormData(event.target)
    const password = String(form.get('password') || '')
    const confirm = String(form.get('confirm') || '')

    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }

    setError('')
    setBusy(true)
    try {
      const session = await signup({
        name: String(form.get('name') || ''),
        email: String(form.get('email') || ''),
        password,
      })
      onAuth(session, 'Account created!')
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
        eyebrow="JOIN THE FORGE"
        title="Sign up"
        text="Create a demo account for this browser."
      />

      <form className="calc-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={6}
            required
          />
        </label>
        <label>
          Confirm password
          <input
            name="confirm"
            type="password"
            autoComplete="new-password"
            minLength={6}
            required
          />
        </label>
        {error ? <p className="auth-error" role="alert">{error}</p> : null}
        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="auth-switch">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </AuthCard>
  )
}
