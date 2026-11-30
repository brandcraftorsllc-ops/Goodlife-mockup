import { useState } from 'react'
import Button from './Button.jsx'
import Icon from './Icon.jsx'
import { situations, contact, images, img } from '../data/content.js'
import './Offer.css'

const empty = { name: '', phone: '', address: '', details: '' }

export default function Offer({ mode, setMode, situation, setSituation }) {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)

  const selling = mode === 'sell'
  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const validate = () => {
    const er = {}
    if (!form.name.trim()) er.name = 'Please tell us your name.'
    if (form.phone.replace(/\D/g, '').length < 10) er.phone = 'Please enter a 10-digit phone number.'
    if (selling && !form.address.trim()) er.address = 'Please add the property address.'
    return er
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length) {
      document.getElementById(`f-${Object.keys(er)[0]}`)?.focus()
      return
    }
    // Front-end concept only: wire this to the CRM / form endpoint when going live.
    setSent(form.name.trim().split(' ')[0])
    setForm(empty)
  }

  return (
    <section className="offer" id="offer" aria-labelledby="offer-title">
      <div className="offer__frame">
        <img
          className="offer__bg"
          src={img(images.dusk, 1800)}
          srcSet={`${img(images.dusk, 900)} 900w, ${img(images.dusk, 1800)} 1800w`}
          sizes="100vw"
          alt=""
          loading="lazy"
        />
        <div className="offer__shade" aria-hidden="true" />

        <div className="offer__inner">
          <div className="offer__copy">
            <p className="offer__kicker">Your next chapter</p>
            <h2 id="offer-title" className="offer__title" data-reveal>
              The first step <em>costs nothing.</em>
            </h2>
            <p className="offer__lead" data-reveal style={{ '--delay': '0.1s' }}>
              Tell us a little about the property. We'll come back with a fair, written cash offer within 24 hours,
              and you decide what happens next.
            </p>
            <a className="offer__phone" href={contact.phoneHref} data-reveal style={{ '--delay': '0.2s' }}>
              <span className="offer__phone-icon">
                <Icon name="phone" size={20} />
              </span>
              <span>
                <small>Or call us directly</small>
                <span className="offer__num">{contact.phoneVanity}</span>
                <span className="offer__sep"> · </span>
                <span className="offer__num">{contact.phoneDisplay}</span>
              </span>
            </a>
          </div>

          <div className="offer__card" data-reveal style={{ '--delay': '0.15s' }}>
            {sent ? (
              <div className="offer__success" role="status">
                <span className="offer__success-icon">
                  <Icon name="check" size={26} />
                </span>
                <h3>Thank you, {sent}.</h3>
                <p>
                  {selling
                    ? "We've got your details. A real person from our team will be in touch shortly to talk through your property."
                    : "We've got your details. Someone from our team will be in touch shortly to talk about finding your next home."}
                </p>
                <button type="button" className="text-link" onClick={() => setSent(null)}>
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="offer__tabs" role="radiogroup" aria-label="I'm here to">
                  {[
                    ['sell', "I'm selling"],
                    ['buy', "I'm buying"],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      role="radio"
                      aria-checked={mode === key}
                      className={mode === key ? 'is-active' : ''}
                      onClick={() => setMode(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <Field id="name" label="Your name" error={errors.name}>
                  <input id="f-name" autoComplete="name" value={form.name} onChange={update('name')} />
                </Field>
                <Field id="phone" label="Phone" error={errors.phone}>
                  <input
                    id="f-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={update('phone')}
                  />
                </Field>

                {selling ? (
                  <>
                    <Field id="address" label="Property address" error={errors.address}>
                      <input
                        id="f-address"
                        autoComplete="street-address"
                        value={form.address}
                        onChange={update('address')}
                      />
                    </Field>
                    <Field id="situation" label="Situation">
                      <select id="f-situation" value={situation} onChange={(e) => setSituation(e.target.value)}>
                        <option value="">Select the closest one</option>
                        {situations.map((s) => (
                          <option key={s.name} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </>
                ) : (
                  <Field id="details" label="What are you looking for?">
                    <textarea
                      id="f-details"
                      rows="3"
                      placeholder="Area, size, or whether rent-to-own interests you"
                      value={form.details}
                      onChange={update('details')}
                    />
                  </Field>
                )}

                <Button type="submit" className="offer__submit">
                  {selling ? 'Get my cash offer' : 'Ask about buying'}
                </Button>
                <p className="offer__fine">No obligation, ever. We never share your details.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ id, label, error, children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={`f-${id}`}>{label}</label>
      {children}
      {error && (
        <p className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
