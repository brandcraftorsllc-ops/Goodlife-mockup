export default function Eyebrow({ index, children, tone = 'dark' }) {
  return (
    <p className={`eyebrow eyebrow--${tone}`}>
      {index && <span className="eyebrow__index">{index}</span>}
      <span className="eyebrow__rule" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
