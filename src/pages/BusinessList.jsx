import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { signInAnonymously } from 'firebase/auth'
import { collection, limit, onSnapshot, query, where } from 'firebase/firestore'
import { ChevronRight, Scissors, Sparkles } from 'lucide-react'
import { auth, db } from '../firebase'
import { isAccepting } from './Business'

function BusinessCard({ business }) {
  const [waiting, setWaiting] = useState(0)

  useEffect(
    () =>
      onSnapshot(
        query(collection(db, 'businesses', business.id, 'tickets'), where('status', '==', 'waiting')),
        (s) => setWaiting(s.size),
      ),
    [business.id],
  )

  const salon = business.category === 'Salon'
  const Icon = salon ? Sparkles : Scissors
  const wait = Math.ceil((waiting * business.serviceMins) / business.staff)

  return (
    <Link to={`/q/${business.slug}`} className="business-link">
      <div className="business-card-top">
        <span className={`business-icon ${salon ? 'salon' : ''}`}>
          <Icon size={23} />
        </span>
        <div>
          <h3>{business.name}</h3>
          <span>{business.category} · {business.address}</span>
        </div>
        <ChevronRight size={18} className="card-arrow" />
      </div>
      <div className="business-card-bottom">
        <span className="open-badge">
          <span />
      {isAccepting(business) ? 'Open now' : 'Closed'}
        </span>
        <div>
          {waiting} waiting · <b>~{wait} min</b>
        </div>
      </div>
    </Link>
  )
}

export default function BusinessList() {
  const [businesses, setBusinesses] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    let stop = () => {}
    let cancelled = false

    async function load() {
      await auth.authStateReady()
      if (!auth.currentUser) await signInAnonymously(auth)
      if (cancelled) return
      stop = onSnapshot(
        query(collection(db, 'businesses'), limit(20)),
        (s) => setBusinesses(s.docs.map((d) => ({ id: d.id, ...d.data() }))),
        (e) => setError(e.message),
      )
    }

    load().catch((e) => setError(e.message))
    return () => {
      cancelled = true
      stop()
    }
  }, [])

  return (
    <section className="business-list">
      <div className="section-heading">
        <h2>Join a queue</h2>
        <span>{businesses.length} {businesses.length === 1 ? 'business' : 'businesses'}</span>
      </div>
      <p>Pick a business and save your spot.</p>
      {businesses.map((b) => (
        <BusinessCard key={b.id} business={b} />
      ))}
      {error && <p>{error}</p>}
    </section>
  )
}