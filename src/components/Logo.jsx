export function LogoMark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5 12.5 11.5 21 19.5V30H4z" />
        <circle cx="12.5" cy="23" r="2.8" />
        <path d="M21 25h15M31 25v4.5M35.5 25v3.2" />
      </g>
    </svg>
  )
}

export default function Logo({ tone = 'dark' }) {
  return (
    <a href="#top" className={`logo logo--${tone}`} aria-label="Good Life Keys, back to top">
      <LogoMark />
      <span className="logo__word">
        Good Life <em>Keys</em>
      </span>
    </a>
  )
}
