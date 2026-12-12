import { useCallback, useMemo, useState } from 'react'
import Toast from '../components/Toast'
import { ToastContext } from './ToastContext'

const TOAST_DURATION = 4000

export default function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const closeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(
    (message, type = 'success') => {
      const id = crypto.randomUUID()
      setToasts((prev) => [...prev, { id, message, type }])
      setTimeout(() => closeToast(id), TOAST_DURATION)
    },
    [closeToast],
  )

  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext value={value}>
      {children}
      <div className="toast-stack" role="status" aria-live="polite">
        {toasts.map((toast) => (
          <Toast key={toast.id} {...toast} onClose={() => closeToast(toast.id)} />
        ))}
      </div>
    </ToastContext>
  )
}
