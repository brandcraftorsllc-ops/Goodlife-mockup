import { facts } from '../data/content.js'
import './Facts.css'

export default function Facts() {
  return (
    <section className="facts" aria-label="Good Life Keys at a glance">
      <div className="container facts__grid">
        {facts.map((f, i) => (
          <div className="facts__item" key={f.label} data-reveal style={{ '--delay': `${i * 0.08}s` }}>
            <p className="facts__value">
              {f.value}
              {f.unit && <span>{f.unit}</span>}
            </p>
            <p className="facts__label">{f.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
