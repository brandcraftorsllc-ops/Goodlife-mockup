import Eyebrow from './Eyebrow.jsx'
import Button from './Button.jsx'
import { LogoMark } from './Logo.jsx'
import { steps } from '../data/content.js'
import './Process.css'

export default function Process() {
  return (
    <section className="process section" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="process__head">
          <Eyebrow index="05">How it works</Eyebrow>
          <h2 id="process-title" className="process__title" data-reveal>
            From first call to <em>keys handed over</em>, in three steps.
          </h2>
        </div>

        <div className="process__track" data-reveal="fade">
          <span className="process__line" aria-hidden="true" />
          <ol className="process__steps">
          {steps.map((step, i) => (
            <li className="step" key={step.title} style={{ '--delay': `${0.2 + i * 0.25}s` }}>
              <p className="step__when">{step.when}</p>
              <span className="step__dot" aria-hidden="true">
                {i === steps.length - 1 ? <LogoMark size={22} /> : i + 1}
              </span>
              <span className="step__numeral" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__body">{step.body}</p>
            </li>
          ))}
          </ol>
        </div>

        <div className="process__cta" data-reveal>
          <p>No obligation at any step. Walk away whenever you like.</p>
          <Button href="#offer">See what your offer could be</Button>
        </div>
      </div>
    </section>
  )
}
