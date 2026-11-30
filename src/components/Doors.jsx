import { useState } from 'react'
import Eyebrow from './Eyebrow.jsx'
import Icon from './Icon.jsx'
import { doors, partners, contact, img } from '../data/content.js'
import './Doors.css'

export default function Doors({ onChooseMode }) {
  const [active, setActive] = useState(0)

  return (
    <section className="doors section" id="doors" aria-labelledby="doors-title">
      <div className="container">
        <div className="doors__head">
          <Eyebrow index="03" tone="light">
            What we do
          </Eyebrow>
          <h2 id="doors-title" className="doors__title" data-reveal>
            Three doors. <em>One of them is yours.</em>
          </h2>
        </div>

        <div className="doors__track">
          {doors.map((door, i) => (
            <article
              key={door.id}
              className={`door ${active === i ? 'is-active' : ''}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              data-reveal
              style={{ '--delay': `${i * 0.1}s` }}
            >
              <img src={img(door.image, 1200)} alt={door.alt} loading="lazy" className="door__img" />
              <div className="door__shade" aria-hidden="true" />
              <span className="door__number">{door.number}</span>
              <div className="door__body">
                <p className="door__kicker">{door.kicker}</p>
                <h3 className="door__title">{door.title}</h3>
                <div className="door__reveal">
                  <div>
                    <p className="door__text">{door.body}</p>
                    <a
                      className="text-link door__link"
                      href={door.cta.href}
                      onClick={() => door.cta.mode && onChooseMode?.(door.cta.mode)}
                    >
                      {door.cta.label}
                      <Icon name="arrow" size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="partners" id="partners" data-reveal>
          <p className="partners__label">Working in East Bay real estate?</p>
          <ul className="partners__list">
            {partners.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="partners__text">
            We work alongside agents, contractors and investors. Bring us a property or a project.
          </p>
          <a className="text-link partners__link" href={contact.phoneHref}>
            Let's talk
            <Icon name="arrow" size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
