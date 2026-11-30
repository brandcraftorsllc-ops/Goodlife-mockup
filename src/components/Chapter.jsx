import { images, img } from '../data/content.js'
import './Chapter.css'

const words = ['Fair', 'Fast', 'Local', 'As-is', 'Yours']

export default function Chapter() {
  return (
    <section className="chapter" aria-labelledby="chapter-title">
      <div className="chapter__frame">
        <img
          className="chapter__bg"
          src={img(images.sunset, 2000)}
          srcSet={`${img(images.sunset, 1000)} 1000w, ${img(images.sunset, 2000)} 2000w`}
          sizes="100vw"
          alt="A wooden family home on a wide lawn at sunset"
          loading="lazy"
        />
        <div className="chapter__shade" aria-hidden="true" />

        <div className="chapter__inner">
          <h2 id="chapter-title" className="chapter__title" data-reveal>
            Your next chapter,
            <br />
            <em>unlocked.</em>
          </h2>

          <ul className="chapter__words" aria-hidden="true" data-reveal style={{ '--delay': '0.2s' }}>
            {words.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>

          <figure className="chapter__inset" data-reveal="clip" style={{ '--delay': '0.15s' }}>
            <img
              src={img(images.kitchen, 800)}
              alt="Two people laughing while cooking dinner at home"
              loading="lazy"
              width="800"
              height="1000"
            />
          </figure>

          <p className="chapter__text" data-reveal style={{ '--delay': '0.25s' }}>
            A fresh start, a smaller place, a clean slate, or simply one less thing to carry. Whatever comes after the
            sale, it starts with a phone call, not a for-sale sign.
          </p>
        </div>
      </div>
    </section>
  )
}
