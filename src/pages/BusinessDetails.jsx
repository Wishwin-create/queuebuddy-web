import { MapPin, Clock3, Users, ArrowRight, ShieldCheck, Scissors, Sparkles } from 'lucide-react'

const time = (m) =>
  new Date(2000, 0, 1, 0, m).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  })

export default function BusinessDetails({ business, ahead, wait, serving, onJoin }) {
  const Icon = business.category === 'Salon' ? Sparkles : Scissors

  return (
    <>
      <div className="page-intro">
        <span className="eyebrow">WELCOME TO YOUR NEXT GOOD LOOK</span>
        <h1>You’re in the right place.</h1>
        <p>Join the queue. Skip the standing around.</p>
      </div>

      <section className="purple-card business-detail">
        <div className="detail-top">
          <span className="business-icon large">
            <Icon size={29} strokeWidth={1.7} />
          </span>
          <span className="open-badge">
            <span />
            {business.isOpen ? 'Open now' : 'Paused'}
          </span>
        </div>
        <h2>{business.name}</h2>
        <p>{business.category}</p>
        <div className="business-meta">
          <span>
            <MapPin size={15} />
            {business.address}
          </span>
          <span>
            <Clock3 size={15} />
            {time(business.opensAt)} – {time(business.closesAt)}
          </span>
        </div>
        <div className="purple-card-divider" />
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
        <span className="live-badge">
          <i />
          Live queue
        </span>
      </div>

      <div className="queue-info">
        <ShieldCheck size={20} />
        <div>
          <b>Your time is yours.</b>
          <p>We’ll hold your place while you get on with your day.</p>
        </div>
      </div>

      <button className="primary-button" disabled={!business.isOpen} onClick={onJoin}>
        Join queue
        <ArrowRight size={19} />
      </button>
      <p className="under-button">No account needed. Just your name and number.</p>

      <div className="info-row">
        <Clock3 size={16} />
        <span>~{business.serviceMins} min per service</span>
        <span>·</span>
        <span>{business.staff} staff available</span>
      </div>
    </>
  )
}