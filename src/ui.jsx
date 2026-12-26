import { Link } from 'react-router-dom'
import { ArrowLeft, Check } from 'lucide-react'

export function Brand({ back }) {
  return (
    <header className="brand-header">
      {back ? (
        <Link to="/" className="back-link" aria-label="Home">
          <ArrowLeft size={20} />
        </Link>
      ) : (
        <img src="/logo.png" alt="" className="brand-logo" />
      )}
      <Link to="/" className="brand-name">
        Queue<span>Buddy</span>
        <span className="brand-dot">.</span>
      </Link>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <span>
        <Check size={13} />
        No app. No account. No hassle.
      </span>
      <div>
        Powered by <b>QueueBuddy<span>.</span></b>
      </div>
    </footer>
  )
}

export const ticketNumber = (n) =>
  n ? `A${String(n).padStart(3, '0')}` : '—'