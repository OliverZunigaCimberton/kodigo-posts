import { useState } from 'react'
import Icon from './Icon'
import Modal from './Modal'

export default function ConfirmDialog({ title, message, confirmLabel, onConfirm, onCancel }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleConfirm = async () => {
    setLoading(true)
    setError(null)
    try {
      await onConfirm()
    } catch {
      setError('No se pudo completar la acción. Intenta de nuevo.')
      setLoading(false)
    }
  }

  return (
    <Modal title={title} onClose={onCancel}>
      <p className="confirm__text">{message}</p>
      {error && (
        <p className="form__alert" role="alert">
          <Icon name="alert" size={18} />
          {error}
        </p>
      )}
      <div className="form__actions">
        <button type="button" className="btn btn--outline" onClick={onCancel} disabled={loading}>
          Cancelar
        </button>
        <button type="button" className="btn btn--danger" onClick={handleConfirm} disabled={loading}>
          <Icon name="trash" size={18} />
          {loading ? 'Eliminando...' : confirmLabel}
        </button>
      </div>
    </Modal>
  )
}
