import Icon from './Icon.jsx'

/**
 * Variants: primary (clay), light (ivory), ghost (outlined), dark (green)
 */
export default function Button({ href, variant = 'primary', icon = 'arrow', children, onClick, type, className = '' }) {
  const cls = `btn btn--${variant} ${className}`
  const inner = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="btn__icon">
          <Icon name={icon} size={16} />
        </span>
      )}
    </>
  )
  if (href) {
    return (
      <a className={cls} href={href} onClick={onClick}>
        {inner}
      </a>
    )
  }
  return (
    <button className={cls} type={type || 'button'} onClick={onClick}>
      {inner}
    </button>
  )
}
