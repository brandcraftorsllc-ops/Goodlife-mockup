import Logo from './Logo.jsx'
import { contact } from '../data/content.js'
import './Footer.css'

const columns = [
  {
    title: 'Sell',
    links: [
      { label: 'Get a cash offer', href: '#offer' },
      { label: 'How it works', href: '#process' },
      { label: 'Situations we help', href: '#situations' },
      { label: 'Compare your options', href: '#compare' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Buy or rent-to-own', href: '#doors' },
      { label: 'Agents & investors', href: '#partners' },
      { label: 'Our promises', href: '#promise' },
      { label: 'Questions', href: '#faq' },
    ],
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p>
              We help homeowners sell quickly and without the hassle, and help buyers find a place to call home.
            </p>
          </div>

          {columns.map((col) => (
            <nav className="footer__col" key={col.title} aria-label={col.title}>
              <p className="footer__heading">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="footer__col">
            <p className="footer__heading">Contact</p>
            <ul>
              <li>
                <a href={contact.phoneHref}>{contact.phoneVanity}</a>
              </li>
              <li>
                <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
              </li>
              <li className="footer__area">{contact.area}</li>
            </ul>
            <ul className="footer__social">
              {contact.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="footer__giant" aria-hidden="true">
          Good Life <em>Keys</em>
        </p>

        <div className="footer__bottom">
          <p>© {year} Good Life Keys. All rights reserved.</p>
          <p>Local · Fair · As-is</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
