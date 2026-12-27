import { Check, CircleAlert, Clock3, ArrowRight } from 'lucide-react'
import { ticketNumber } from '../ui'

function Outcome({icon:Icon,tone,title, text, children}){
    return(
        <div className="outcome">
            <span className={`outcome-icon ${tone}`}>
                <Icon size={38}/>
            </span>
            <h1>{title}</h1>
            <p>{text}</p>
            {children}
        </div>
    )
}

export function Served({ business, mine, onDone }) {
  return (
    <Outcome icon={Check} tone="success" title="You have been served"
      text="A little less waiting. A little more living. Thanks for using QueueBuddy!">
      <div className="card summary">
        <div><span>Your ticket</span><b>{ticketNumber(mine.number)}</b></div>
        <div><span>Business</span><b>{business.name}</b></div>
      </div>
      <button className="primary-button" onClick={onDone}>
        Done <Check size={19} />
      </button>
    </Outcome>
  )
}
export function Skipped({ removed, isOpen, onRejoin, onClose }) {
  return (
    <Outcome icon={CircleAlert} tone="amber"
      title={removed ? 'Your ticket was removed' : 'Your ticket was skipped'}
      text="No worries — join again for a new spot at the end of the queue.">
      <button className="primary-button" disabled={!isOpen} onClick={onRejoin}>
        Rejoin queue <ArrowRight size={19} />
      </button>
      <button className="outline-button" onClick={onClose}>Close</button>
    </Outcome>
  )
}

export function Closed() {
  return (
    <Outcome icon={Clock3} tone="neutral" title="Currently closed"
      text="We’re taking a little break. Please check back soon.">
      <button className="primary-button" disabled>Queue closed</button>
    </Outcome>
  )
}