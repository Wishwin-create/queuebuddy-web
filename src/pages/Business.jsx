import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { signInAnonymously } from 'firebase/auth'
import { doc, getDoc, onSnapshot } from 'firebase/firestore'
import { auth, db } from '../firebase'
import { Brand, Footer } from '../ui'
import Queue from './Queue'

// Minutes since midnight in Sri Lanka (UTC+5:30)
export function isAccepting(b) {
  const now = (Math.floor(Date.now() / 60000) + 330) % 1440
  const inHours =
    b.opensAt < b.closesAt
      ? now >= b.opensAt && now < b.closesAt
      : b.opensAt > b.closesAt && (now >= b.opensAt || now < b.closesAt)
  return b.isOpen && inHours
}

export default function Business() {
  const { slug } = useParams()
  const [business, setBusiness] = useState(null)
  const [error, setError] = useState('')
  const [, setTick] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setTick((t) => t + 1), 30000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    let stop = () => {}
    let cancelled = false

    async function load() {
      await auth.authStateReady()
      if (!auth.currentUser) await signInAnonymously(auth)

      const link = await getDoc(doc(db, 'slugs', slug))
      if (cancelled) return
      if (!link.exists()) return setError('We could not find that business.')

      stop = onSnapshot(
        doc(db, 'businesses', link.data().businessId),
        (snap) => setBusiness({ id: snap.id, ...snap.data() }),
        (e) => setError(e.message),
      )
    }

    load().catch((e) => setError(e.message))
    return () => {
      cancelled = true
      stop()
    }
  }, [slug])

  return (
    <main className="app-frame queue-page">
      <Brand back />
      {business && (
        <div className="queue-page-label">
          <span>{business.name}</span>
        </div>
      )}
      <div className="screen-content">
        {error ? (
          <p className="under-button">{error}</p>
        ) : business ? (
      <Queue id={business.id} business={{ ...business, isOpen: isAccepting(business) }} />
        ) : (
          <p className="under-button">Getting your queue ready…</p>
        )}
      </div>
      <Footer />
    </main>
  )
}