import { Users, Clock3, ShieldCheck, ArrowRight } from 'lucide-react'

export default function JoinSheet({ business, ahead, wait, busy, error, onSubmit, onClose }) {
  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="join-sheet" role="dialog" aria-modal="true">
        <div className="sheet-handle" />
        <span className="sheet-ticket">
          <Users size={25} />
        </span>
        <h2 className="sheet-title">Let’s save your spot.</h2>
        <p>Join the queue at {business.name}.</p>

        <div className="sheet-stats">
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
        </div>

        <form onSubmit={onSubmit}>
          <label htmlFor="name">Name <span>*</span></label>
          <input id="name" name="name" placeholder="Your name" maxLength={50} required />

          <label htmlFor="phone">Phone <span>*</span></label>
          <input id="phone" name="phone" type="tel" placeholder="Your phone number" maxLength={20} required />

          <p className="privacy-note">
            <ShieldCheck size={14} />
            You can hold one active ticket at a time.
          </p>
          <button className="primary-button" type="submit" disabled={busy}>
            {busy ? 'Joining…' : 'Join queue'}
            <ArrowRight size={18} />
          </button>
          <button className="text-button" type="button" onClick={onClose}>
            Cancel
          </button>
          {error && <p className="privacy-note">{error}</p>}
        </form>
      </div>
    </>
  )
}