import { Link } from 'react-router-dom'
import SectionHead from './SectionHead.jsx'

export default function AuthCard({ user, children }) {
  return (
    <main className="section page auth-page">
      <div className="auth-card">
        {user ? (
          <>
            <SectionHead eyebrow="ACCOUNT" title="You are already in" text={`Signed in as ${user.name}.`} />
            <Link className="btn btn-primary" to="/">Back to home</Link>
          </>
        ) : children}
      </div>
    </main>
  )
}
