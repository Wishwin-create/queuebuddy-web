import { ScanLine, Ticket, BellRing, ShieldCheck, QrCode, Sparkles } from 'lucide-react'
import { Brand, Footer } from '../ui'
import BusinessList from './BusinessList'
const steps = [
  [ScanLine, 'Scan', 'Open the QR link'],
  [Ticket, 'Join', 'Save your spot'],
  [BellRing, 'Relax', 'Track your turn'],
]

export default function Home() {
  return (
    <main className="app-frame home">
      <Brand />

      <section className="welcome">
        <div className="eyebrow">
          <Sparkles size={13} />
          YOUR TIME, NOT IN LINE
        </div>
        <h1>
          Less waiting.
          <br />
          <span>More living.</span>
        </h1>
        <p>
          Scan a business QR code to join a queue.
          <br />
          We’ll keep your spot. You do your thing.
        </p>

        <div className="scan-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <span className="floating-spark">✦</span>
          <div className="qr-tile">
            <span className="scan-corner tl" />
            <span className="scan-corner tr" />
            <QrCode size={79} strokeWidth={1.5} />
            <span className="scan-corner bl" />
            <span className="scan-corner br" />
          </div>
          <div className="spot-pill">
            <span className="tiny-check">
              <ShieldCheck size={13} />
            </span>
            Your spot is saved
            <span className="pill-dot" />
          </div>
        </div>
      </section>
            <BusinessList />
      <section className="how-it-works">
        <h2>A little scan. A lot of freedom.</h2>
        <div className="steps">
          {steps.map(([Icon, title, detail], i) => (
            <div className="step" key={title}>
              <span>
                <Icon size={21} />
              </span>
              <h3>{title}</h3>
              <p>{detail}</p>
              {i < 2 && <span className="step-dots">···</span>}
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}