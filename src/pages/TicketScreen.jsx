import { useEffect, useState } from 'react'
import { BellRing, Users, Clock3 } from 'lucide-react'
import { ticketNumber } from '../ui'

export function notify() {
  try {
    navigator.vibrate?.([160, 90, 160])
    const audio = new AudioContext()
    const tone = audio.createOscillator()
    tone.connect(audio.destination)
    tone.frequency.value = 660
    tone.start()
    tone.stop(audio.currentTime + 0.3)
    tone.onended = () => audio.close()
  } catch {
    // The browser may block sound or vibration.
  }
}

export default function TicketScreen({ business, mine, ahead, wait, serving, busy, onCancel }) {
  const [leaving, setLeaving] = useState(false)
  const called = mine.status === 'called'
  const almost = !called && ahead <= 2

  useEffect(() => {
    if (almost || called) notify()
  }, [almost, called])

  return (
    <>
      <div className="page-intro">
        <span className="eyebrow">YOUR SPOT IS SAVED</span>
        <h1>{called ? 'Good things are here.' : almost ? 'You’re up soon.' : 'Go on. Enjoy your time.'}</h1>
        <p>{called ? 'Head to the counter.' : 'We’ll do the waiting. You do the living.'}</p>
      </div>

      {almost && (
        <div className="alert-banner">
          <BellRing size={23} />
          <div>
            <b>Almost your turn</b>
            <p>Just {ahead} ahead. Please head to the shop.</p>
          </div>
        </div>
      )}

      <section className="purple-card ticket-card">
        <span className="ticket-label">{called ? 'IT’S YOUR TURN NOW' : 'YOUR QUEUE TICKET'}</span>
        <h2>{ticketNumber(mine.number)}</h2>
        <p>{business.name}</p>
        <div className="ticket-perforation" />
        <div className="stats">
          <div>
            <Users size={17} />
            <strong>{ahead}</strong>
            <span>people ahead</span>
          </div>
          <div>
            <Clock3 size={17} />
            <strong>{wait}<small> min</small></strong>
            <span>estimated wait</span>
          </div>
        </div>
      </section>

      <div className="card now-serving">
        <span className="serving-icon">
          <Users size={21} />
        </span>
        <div>
          <span>Now serving</span>
          <strong>{serving}</strong>
        </div>
        <span className="live-badge"><i />Live queue</span>
      </div>

      <div className="card progress-card">
        <div>
          <b>You’re getting closer</b>
          <span>{ahead} ahead of you</span>
        </div>
        <div className="progress-track">
          <span style={{ width: `${100 / (ahead + 1)}%` }} />
        </div>
        <p><BellRing size={15} />We will alert you when your turn is near</p>
      </div>

      <button className="outline-button cancel-button" onClick={() => setLeaving(true)}>
        Cancel queue
      </button>
      <p className="under-button">Keep this page open. We’ll keep you updated.</p>

      {leaving && (
        <>
          <div className="overlay" />
          <div className="confirmation" role="alertdialog" aria-modal="true">
            <h2>Leave this queue?</h2>
            <p>You’ll lose your current spot.</p>
            <button className="outline-button" onClick={() => setLeaving(false)}>
              Stay in queue
            </button>
            <button className="primary-button danger-button" disabled={busy} onClick={onCancel}>
              Yes, leave queue
            </button>
          </div>
        </>
      )}
    </>
  )
}