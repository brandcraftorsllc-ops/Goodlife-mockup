import Eyebrow from './Eyebrow.jsx'
import Icon from './Icon.jsx'
import { LogoMark } from './Logo.jsx'
import { ledger } from '../data/content.js'
import './Ledger.css'

export default function Ledger() {
  return (
    <section className="ledger section" id="compare" aria-labelledby="ledger-title">
      <div className="container">
        <div className="ledger__head">
          <div>
            <Eyebrow index="02">The comparison</Eyebrow>
            <h2 id="ledger-title" className="ledger__title" data-reveal>
              Two ways to sell. <em>Only one asks nothing of you.</em>
            </h2>
          </div>
          <p className="ledger__intro" data-reveal style={{ '--delay': '0.1s' }}>
            Listing a house the traditional way can take months and a lot of money before you see a dollar. Here's
            how it compares, line by line.
          </p>
        </div>

        <div className="ledger__table" role="table" aria-label="The usual way compared with Good Life Keys">
          <div className="ledger__row ledger__row--head" role="row">
            <span role="columnheader" className="ledger__topic">
              <span className="sr-only">Topic</span>
            </span>
            <span role="columnheader" className="ledger__usual">
              The usual way
            </span>
            <span role="columnheader" className="ledger__ours">
              <LogoMark size={26} /> With Good Life Keys
            </span>
          </div>

          {ledger.map((row, i) => (
            <div className="ledger__row" role="row" key={row.topic} data-reveal style={{ '--delay': `${i * 0.06}s` }}>
              <span role="rowheader" className="ledger__topic">
                <span className="ledger__num">0{i + 1}</span>
                {row.topic}
              </span>
              <span role="cell" className="ledger__usual">
                <Icon name="cross" size={16} />
                {row.usual}
              </span>
              <span role="cell" className="ledger__ours">
                <Icon name="check" size={16} />
                {row.ours}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
