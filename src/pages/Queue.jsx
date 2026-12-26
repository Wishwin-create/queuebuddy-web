import { useEffect, useState } from 'react'
import {
  collection, doc, onSnapshot, query, where,
  runTransaction, serverTimestamp, updateDoc,
} from 'firebase/firestore'
import { auth, db } from '../firebase'
import BusinessDetails from './BusinessDetails'
import { ticketNumber } from '../ui'

export default function Queue({ id, business }) {
  const uid = auth.currentUser.uid
  const [mine, setMine] = useState(null)
  const [active, setActive] = useState([])
  const [form, setForm] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const tickets = collection(db, 'businesses', id, 'tickets')
    const fail = (e) => setError(e.message)
    const stopMine = onSnapshot(doc(tickets, uid), (s) => setMine(s.data()), fail)
    const stopActive = onSnapshot(
      query(tickets, where('status', 'in', ['waiting', 'called'])),
      (s) => setActive(s.docs.map((d) => d.data())),
      fail,
    )
    return () => {
      stopMine()
      stopActive()
    }
  }, [id, uid])

  async function run(action) {
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (e) {
      setError(e.message)
    }
    setBusy(false)
  }

  function join(e) {
    e.preventDefault()
    const data = new FormData(e.target)
    run(() =>
      runTransaction(db, async (tx) => {
        const businessRef = doc(db, 'businesses', id)
        const number = (await tx.get(businessRef)).data().lastNumber + 1
        tx.set(doc(businessRef, 'tickets', uid), {
          number,
          status: 'waiting',
          createdAt: serverTimestamp(),
        })
        tx.set(doc(businessRef, 'contacts', uid), {
          name: data.get('name').trim(),
          phone: data.get('phone').trim(),
        })
        tx.update(businessRef, { lastNumber: number })
      }),
    )
  }

  const cancel = () =>
    window.confirm('Leave the queue?') &&
    run(() =>
      updateDoc(doc(db, 'businesses', id, 'tickets', uid), {
        status: 'cancelled',
        finishedAt: serverTimestamp(),
      }),
    )

  const inQueue = mine && ['waiting', 'called'].includes(mine.status)
  const waiting = active.filter((t) => t.status === 'waiting')
  const ahead = waiting.filter((t) => !inQueue || t.number < mine.number).length
  const wait = Math.ceil((ahead * business.serviceMins) / business.staff)

  if (inQueue) {
    return (
      <>
        <section className="card ticket">
          <p>Your queue ticket</p>
          <h1>A{String(mine.number).padStart(3, '0')}</h1>
          {mine.status === 'called' ? (
            <h3>It’s your turn now!</h3>
          ) : (
            <p>{ahead} people ahead · about {wait} min</p>
          )}
        </section>
        {mine.status === 'waiting' && ahead <= 2 && <p>Almost your turn.</p>}
        <button disabled={busy} onClick={cancel}>Cancel queue</button>
        {error && <p>{error}</p>}
      </>
    )
  }

  const serving = ticketNumber(active.find((t) => t.status === 'called')?.number)

  return (
    <>
      {mine?.status === 'served' && <p>Thanks for your visit!</p>}
      {mine?.status === 'skipped' && <p>Your ticket was skipped. You can rejoin.</p>}
      {mine?.status === 'removed' && <p>Your ticket was removed.</p>}
      <BusinessDetails
        business={business}
        ahead={ahead}
        wait={wait}
        serving={serving}
        onJoin={() => setForm(true)}
      />
      {form && business.isOpen && (
        <form onSubmit={join}>
          <input name="name" placeholder="Your name" maxLength="50" required />
          <input name="phone" type="tel" placeholder="Phone number" maxLength="20" required />
          <button className="primary-button" disabled={busy}>
            {busy ? 'Joining...' : 'Confirm'}
          </button>
        </form>
      )}
      {error && <p>{error}</p>}
    </>
  )

}