import Eyebrow from './Eyebrow.jsx'
import { pledges, images, img } from '../data/content.js'
import './Pledge.css'

export default function Pledge() {
  return (
    <section className="pledge section" id="promise" aria-labelledby="pledge-title">
      <div className="container pledge__grid">
        <figure className="pledge__fig" data-reveal="clip">
          <img
            src={img(images.porch, 1100)}
            alt="A white home with a wraparound porch and a green lawn"
            loading="lazy"
            width="1100"
            height="1300"
          />
          <figcaption>
            <span className="pledge__quote-mark" aria-hidden="true">
              &ldquo;
            </span>
            Life doesn't always go to plan. We're here to make the next part simpler.
            <span className="pledge__by">The Good Life Keys team</span>
          </figcaption>
        </figure>

        <div className="pledge__content">
          <Eyebrow index="06">Our word</Eyebrow>
          <h2 id="pledge-title" className="pledge__title" data-reveal>
            Four promises we make <em>to every homeowner.</em>
          </h2>

          <ol className="pledge__list">
            {pledges.map((p, i) => (
              <li key={p.title} data-reveal style={{ '--delay': `${i * 0.08}s` }}>
                <span className="pledge__num">{['i', 'ii', 'iii', 'iv'][i]}.</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
