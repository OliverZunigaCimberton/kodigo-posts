import Icon from './Icon'
import StatusMessage from './StatusMessage'

export default function ErrorState({ title, onRetry }) {
  return (
    <StatusMessage
      variant="error"
      icon="alert"
      title={title}
      message="Revisa tu conexión a internet e intenta de nuevo."
    >
      <button type="button" className="btn btn--primary" onClick={onRetry}>
        <Icon name="refresh" size={18} />
        Reintentar
      </button>
    </StatusMessage>
  )
}
