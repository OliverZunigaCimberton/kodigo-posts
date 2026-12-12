import { Link } from 'react-router-dom'
import { pluralize } from '../utils/format'
import Avatar from './Avatar'
import Icon from './Icon'

export default function UserCard({ user, postCount }) {
  return (
    <article className="card user-card">
      <div className="user-card__top">
        <Avatar name={user.name} id={user.id} size="lg" />
        <div>
          <h3>{user.name}</h3>
          <p className="muted">@{user.username}</p>
        </div>
      </div>

      <ul className="user-card__info">
        <li>
          <Icon name="mail" size={16} />
          <a href={`mailto:${user.email}`}>{user.email}</a>
        </li>
        <li>
          <Icon name="building" size={16} />
          <span>{user.company.name}</span>
        </li>
      </ul>

      <p className="user-card__phrase">“{user.company.catchPhrase}”</p>

      <div className="user-card__footer">
        <span className="muted">
          {postCount === null ? 'Cargando...' : pluralize(postCount, 'publicación', 'publicaciones')}
        </span>
        <Link to={`/usuarios/${user.id}`} className="btn btn--primary btn--sm">
          Ver publicaciones
          <Icon name="arrowRight" size={16} />
        </Link>
      </div>
    </article>
  )
}
