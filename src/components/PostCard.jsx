import { Link } from 'react-router-dom'
import Avatar from './Avatar'
import Icon from './Icon'

export default function PostCard({ post, author, showAuthor = true, onEdit, onDelete }) {
  return (
    <article className="card post-card">
      <header className="post-card__header">
        <span className="badge">#{post.id}</span>
        {post.isLocal && <span className="badge badge--new">Nueva</span>}
      </header>

      <h3 className="post-card__title">{post.title}</h3>
      <p className="post-card__body">{post.body}</p>

      <footer className="post-card__footer">
        {showAuthor && author && (
          <Link to={`/usuarios/${author.id}`} className="post-card__author">
            <Avatar name={author.name} id={author.id} size="sm" />
            {author.name}
          </Link>
        )}
        <div className="post-card__actions">
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => onEdit(post)}
            aria-label={`Editar publicación ${post.id}`}
          >
            <Icon name="edit" size={16} />
            Editar
          </button>
          <button
            type="button"
            className="btn btn--danger-ghost btn--sm"
            onClick={() => onDelete(post)}
            aria-label={`Eliminar publicación ${post.id}`}
          >
            <Icon name="trash" size={16} />
            Eliminar
          </button>
        </div>
      </footer>
    </article>
  )
}
