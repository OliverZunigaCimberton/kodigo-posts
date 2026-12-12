import Icon from './Icon'

export default function StatusMessage({ icon = 'inbox', title, message, variant = 'empty', children }) {
  return (
    <div className={`status status--${variant}`} role={variant === 'error' ? 'alert' : undefined}>
      <span className="status__icon">
        <Icon name={icon} size={28} />
      </span>
      <h3>{title}</h3>
      {message && <p>{message}</p>}
      {children && <div className="status__actions">{children}</div>}
    </div>
  )
}
