import { useEffect, useState } from 'react'
import {
  collection, doc, onSnapshot, query, where,
  runTransaction, serverTimestamp, updateDoc,
} from 'firebase/firestore'
import { auth, db } from '../firebase'
import BusinessDetails from './BusinessDetails'
import { ticketNumber } from '../ui'
import JoinSheet from './JoinSheet'
import TicketScreen from './TicketScreen'
import CalledScreen from './CalledScreen'
import { Served, Skipped, Closed } from './EndScreens'

export default function Queue({ id, business }) {
  const uid = auth.currentUser.uid
  const [mine, setMine] = useState(null)
  const [active, setActive] = useState([])
  const [form, setForm] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
    const [dismissed, setDismissed] = useState(() => localStorage.getItem(`done:${id}`))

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
      setForm(false)   // ← the new line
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
  const serving = ticketNumber(active.find((t) => t.status === 'called')?.number)

    function done() {
    localStorage.setItem(`done:${id}`, String(mine.number))
    setDismissed(String(mine.number))
  }

  const finished = mine && String(mine.number) !== dismissed
  let screen

  if (inQueue && mine.status === 'called') {
    screen = <CalledScreen business={business} mine={mine} busy={busy} onCancel={cancel} />
  } else if (inQueue) {
    screen = (
      <TicketScreen business={business} mine={mine} ahead={ahead} wait={wait}
        serving={serving} busy={busy} onCancel={cancel} />
    )
  } else if (finished && mine.status === 'served') {
    screen = <Served business={business} mine={mine} onDone={done} />
  } else if (finished && ['skipped', 'removed'].includes(mine.status)) {
    screen = (
      <Skipped removed={mine.status === 'removed'} isOpen={business.isOpen}
        onRejoin={() => { done(); setForm(true) }} onClose={done} />
    )
  } else if (!business.isOpen) {
    screen = <Closed />
  } else {
    screen = (
      <BusinessDetails business={business} ahead={ahead} wait={wait}
        serving={serving} onJoin={() => setForm(true)} />
    )
  }

  return (
    <>
      {screen}
      {form && !inQueue && business.isOpen && (
        <JoinSheet business={business} ahead={ahead} wait={wait} busy={busy}
          error={error} onSubmit={join} onClose={() => setForm(false)} />
      )}
      {error && <p className="under-button">{error}</p>}
    </>
  )
}