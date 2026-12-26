import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { signInAnonymously } from 'firebase/auth'
import { doc, getDoc, onSnapshot } from 'firebase/firestore'
import { auth, db } from '../firebase'
import Queue from './Queue'

const time = (m) =>
  new Date(2000, 0, 1, 0, m).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  })

export default function Business() {
  const { slug } = useParams()
  const [business, setBusiness] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let stop = () => {}
    let cancelled = false

    async function load() {
      await auth.authStateReady()
      if (!auth.currentUser) await signInAnonymously(auth)

      const link = await getDoc(doc(db, 'slugs', slug))
      if (!link.exists()) return setError('We could not find that business.')
      if (cancelled) return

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

  if (error) return <main>{error}</main>
  if (!business) return <main>Loading...</main>

  return (
    <main>
      <h2>
        Queue<span>Buddy.</span>
      </h2>
      <h1>You’re in the right place.</h1>
      <section className="card">
        <p className="badge">{business.isOpen ? '● Open now' : '● Paused'}</p>
        <h3>{business.name}</h3>
        <p>{business.category}</p>
        <p>{business.address}</p>
        <p>
          {time(business.opensAt)} – {time(business.closesAt)}
        </p>
      </section>
      <Queue id={business.id} business={business} />
    </main>
  )
}