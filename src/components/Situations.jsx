import { useState } from 'react'
import Eyebrow from './Eyebrow.jsx'
import Button from './Button.jsx'
import { situations } from '../data/content.js'
import './Situations.css'

export default function Situations({ onPick }) {
  const [current, setCurrent] = useState(0)
  const s = situations[current]

  return (
    <section className="situations section" id="situations" aria-labelledby="situations-title">
      <div className="container situations__grid">
        <div className="situations__main">
          <Eyebrow index="04">Whatever brought you here</Eyebrow>
          <h2 id="situations-title" className="situations__title" data-reveal>
            Life happens. <em>Your offer stays fair.</em>
          </h2>
          <p className="situations__hint">Tap the one that sounds like you.</p>

          <ul className="situations__list" data-reveal style={{ '--delay': '0.1s' }}>
            {situations.map((item, i) => (
              <li key={item.name}>
                <button
                  type="button"
                  aria-pressed={current === i}
                  className={current === i ? 'is-current' : ''}
                  onClick={() => setCurrent(i)}
                  onMouseEnter={() => setCurrent(i)}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <aside className="situations__panel" aria-live="polite">
          <div className="situations__card" key={current}>
            <p className="situations__count">
              <span>{String(current + 1).padStart(2, '0')}</span> / {situations.length}
            </p>
            <h3 className="situations__name">{s.name}</h3>
            <p className="situations__note">{s.note}</p>
            <Button href="#offer" variant="dark" onClick={() => onPick?.(s.name)}>
              Start with this
            </Button>
          </div>
          <p className="situations__foot">None of it surprises us. None of it changes how fairly we treat you.</p>
        </aside>
      </div>
    </section>
  )
}
