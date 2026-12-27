import { useEffect, useState } from 'react'
import { BellRing, Clock3, CircleAlert } from 'lucide-react'
import { ticketNumber } from '../ui'
import { notify } from './TicketScreen'

export default function CalledScreen({ business, mine, busy, onCancel }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    notify()
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const seconds = mine.calledAt
    ? Math.max(0, Math.min(300, 300 - Math.floor((now - mine.calledAt.toMillis()) / 1000)))
    : null

  return (
    <>
      <div className="page-intro">
        <span className="eyebrow">YOUR SPOT IS SAVED</span>
        <h1>Good things are here.</h1>
        <p>Head to the counter — they’re expecting you.</p>
      </div>

      <div className="alert-banner success">
        <BellRing size={23} />
        <div>
          <b>Your turn is here!</b>
          <p>Thanks for waiting. Let’s get you sorted.</p>
        </div>
      </div>

      <section className="purple-card ticket-card">
        <span className="ticket-label">IT’S YOUR TURN NOW</span>
        <h2>{ticketNumber(mine.number)}</h2>
        <p>{business.name}</p>
        <div className="ticket-perforation" />
        <p>We’re ready for you. Come on in!</p>
      </section>

      {seconds !== null && (
        <div className="countdown card">
          <Clock3 size={22} />
          <strong>
            {String(Math.floor(seconds / 60)).padStart(2, '0')}:
            {String(seconds % 60).padStart(2, '0')}
          </strong>
          <span>time to arrive</span>
        </div>
      )}
      <div className="amber-note">
        <CircleAlert size={19} />
        Please go to the counter within 5 minutes
      </div>

      <button
        className="text-button"
        disabled={busy}
        onClick={() => window.confirm('Leave the queue?') && onCancel()}
      >
        Cancel queue
      </button>
    </>
  )
}