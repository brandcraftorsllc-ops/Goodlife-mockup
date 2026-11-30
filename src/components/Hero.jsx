import Button from './Button.jsx'
import Icon from './Icon.jsx'
import { heroPromises, contact, images, img } from '../data/content.js'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__frame">
        <img
          className="hero__img"
          src={img(images.hero, 1800)}
          srcSet={`${img(images.hero, 900)} 900w, ${img(images.hero, 1500)} 1500w, ${img(images.hero, 2200)} 2200w`}
          sizes="100vw"
          alt="A craftsman bungalow with a front porch, framed by autumn trees"
          fetchPriority="high"
        />
        <div className="hero__shade" aria-hidden="true" />

        <p className="hero__aside" aria-hidden="true">
          A real
          <br />
          local
          <br />
          home buyer
        </p>

        <div className="hero__content">
          <p className="hero__kicker">
            <Icon name="pin" size={15} />
            Oakland · Berkeley · Hayward · East Bay
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line" style={{ '--d': '0.1s' }}>
              Sell the house.
            </span>
            <span className="hero__line" style={{ '--d': '0.25s' }}>
              Keep the <em>good life.</em>
            </span>
          </h1>
          <div className="hero__bottom">
            <p className="hero__lead">
              We're a local buyer paying cash for East Bay homes in any condition. A fair offer in 24 hours, a closing
              date you choose, and not a single repair, showing or commission.
            </p>
            <div className="hero__ctas">
              <Button href="#offer">Get my cash offer</Button>
              <Button href={contact.phoneHref} variant="ghost" icon="phone">
                Call {contact.phoneVanity}
              </Button>
            </div>
          </div>
        </div>

        <aside className="hero__card" aria-label="What you can expect">
          <p className="hero__card-label">Your offer, at a glance</p>
          <ul>
            {heroPromises.map((p) => (
              <li key={p}>
                <span className="hero__check">
                  <Icon name="check" size={14} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
