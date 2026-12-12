import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import StatusMessage from '../components/StatusMessage'

export default function NotFound() {
  return (
    <>
      <title>Página no encontrada | Kodigo Posts</title>
      <StatusMessage
        icon="alert"
        title="Página no encontrada"
        message="La ruta que buscas no existe. Revisa la dirección o vuelve al inicio."
      >
        <Link to="/" className="btn btn--primary">
          <Icon name="home" size={18} />
          Ir al inicio
        </Link>
      </StatusMessage>
    </>
  )
}
