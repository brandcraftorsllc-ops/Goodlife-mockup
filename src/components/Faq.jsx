import { useState } from 'react'
import Eyebrow from './Eyebrow.jsx'
import Icon from './Icon.jsx'
import { faqs, contact } from '../data/content.js'
import './Faq.css'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="faq section" id="faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div className="faq__side">
          <Eyebrow index="07">Questions</Eyebrow>
          <h2 id="faq-title" className="faq__title" data-reveal>
            Good questions. <em>Straight answers.</em>
          </h2>
          <div className="faq__call" data-reveal style={{ '--delay': '0.1s' }}>
            <p>Rather talk it through?</p>
            <a href={contact.phoneHref}>
              <Icon name="phone" size={18} />
              {contact.phoneVanity}
            </a>
            <span>{contact.phoneDisplay}</span>
          </div>
        </div>

        <div className="faq__list">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <div className={`faq__item ${isOpen ? 'is-open' : ''}`} key={item.q} data-reveal style={{ '--delay': `${i * 0.05}s` }}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    <span className="faq__toggle" aria-hidden="true">
                      <Icon name="plus" size={18} />
                    </span>
                  </button>
                </h3>
                <div className="faq__answer" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
