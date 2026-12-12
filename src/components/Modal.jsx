import { useEffect, useRef } from 'react'
import Icon from './Icon'

// Usa <dialog> nativo: atrapa el foco, se cierra con Esc y bloquea el fondo
export default function Modal({ title, onClose, children }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    // showModal enfoca el primer botón (la X); preferimos el primer campo del formulario si existe
    dialog.querySelector('input, select, textarea')?.focus()
  }, [])

  const handleCancel = (event) => {
    event.preventDefault()
    onClose()
  }

  // Cierra solo si el clic empieza en el fondo, no al arrastrar desde un input
  const handleBackdrop = (event) => {
    if (event.target === dialogRef.current) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="modal-title"
      onCancel={handleCancel}
      onMouseDown={handleBackdrop}
    >
      <div className="modal__content">
        <header className="modal__header">
          <h2 id="modal-title">{title}</h2>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Cerrar">
            <Icon name="close" />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  )
}
