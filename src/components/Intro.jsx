import Eyebrow from './Eyebrow.jsx'
import { images, img } from '../data/content.js'
import './Intro.css'

export default function Intro() {
  return (
    <section className="intro section" id="intro" aria-labelledby="intro-title">
      <div className="container intro__grid">
        <div className="intro__head">
          <Eyebrow index="01">Who we are</Eyebrow>
          <h2 id="intro-title" className="intro__title" data-reveal>
            A house should open doors, <em>not hold you in place.</em>
          </h2>
        </div>

        <figure className="intro__fig intro__fig--main" data-reveal="clip">
          <img
            src={img(images.morning, 1100)}
            alt="A wooden house glowing in early morning light"
            loading="lazy"
            width="1100"
            height="1375"
          />
        </figure>

        <figure className="intro__fig intro__fig--small" data-reveal="clip" style={{ '--delay': '0.15s' }}>
          <img
            src={img(images.livingRoom, 700)}
            alt="A lived-in living room full of plants and books"
            loading="lazy"
            width="700"
            height="525"
          />
          <figcaption>Homes with history. We buy them as they are.</figcaption>
        </figure>

        <div className="intro__copy" data-reveal style={{ '--delay': '0.1s' }}>
          <p className="intro__lead">
            Good Life Keys buys homes directly from East Bay homeowners, so selling never has to mean months of open
            houses, repair bills and waiting on someone else's lender.
          </p>
          <p>
            We look at the property, listen to what you need, and put a fair cash number on the table. Some people
            reach us in the middle of a hard season. Others simply want the easier way. Either way, you'll talk to a
            real, local person who answers the phone, and you'll decide what happens next.
          </p>
          <p className="intro__sign">
            <span>Frank &amp; the Good Life Keys team</span>
            Serving Oakland, Berkeley, Hayward &amp; the East Bay
          </p>
        </div>
      </div>
    </section>
  )
}
