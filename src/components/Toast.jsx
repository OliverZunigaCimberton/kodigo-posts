import Icon from './Icon'

export default function Toast({ message, type, onClose }) {
  return (
    <div className={`toast toast--${type}`}>
      <Icon name={type === 'error' ? 'alert' : 'check'} className="toast__icon" />
      <p>{message}</p>
      <button type="button" className="btn-icon btn-icon--sm" onClick={onClose} aria-label="Cerrar notificación">
        <Icon name="close" size={16} />
      </button>
    </div>
  )
}
