import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { nav, contact } from '../data/content.js'
import './Header.css'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)
  const solid = scrolled || open

  return (
    <header className={`header ${solid ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header__bar">
        <Logo tone={solid ? 'dark' : 'light'} />

        <nav className="header__nav" aria-label="Main">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <a className="header__phone" href={contact.phoneHref} aria-label={`Call ${contact.phoneVanity}`}>
            <Icon name="phone" size={16} />
            <span>{contact.phoneVanity}</span>
          </a>
          <a className="header__cta" href="#offer">
            Get my offer
          </a>
          <button
            className="header__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'cross' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          {nav.map((item, i) => (
            <a key={item.href} href={item.href} onClick={close} style={{ '--i': i }}>
              <span className="mobile-menu__num">0{i + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <a className="btn btn--primary" href="#offer" onClick={close}>
            <span>Get my cash offer</span>
            <span className="btn__icon">
              <Icon name="arrow" size={16} />
            </span>
          </a>
          <a className="mobile-menu__phone" href={contact.phoneHref}>
            Call {contact.phoneVanity} · {contact.phoneDisplay}
          </a>
        </div>
      </div>
    </header>
  )
}
