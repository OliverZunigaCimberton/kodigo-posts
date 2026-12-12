import { Link, useParams } from 'react-router-dom'
import Avatar from '../components/Avatar'
import ErrorState from '../components/ErrorState'
import Icon from '../components/Icon'
import Loader from '../components/Loader'
import NewPostButton from '../components/NewPostButton'
import PostList from '../components/PostList'
import StatusMessage from '../components/StatusMessage'
import { usePosts } from '../hooks/usePosts'
import { useUsers } from '../hooks/useUsers'
import { pluralize } from '../utils/format'

function InfoItem({ icon, label, children }) {
  return (
    <div className="profile__item">
      <dt>
        <Icon name={icon} size={16} />
        {label}
      </dt>
      <dd>{children}</dd>
    </div>
  )
}

const backLink = (
  <Link to="/usuarios" className="back-link">
    <Icon name="arrowLeft" size={18} />
    Volver a usuarios
  </Link>
)

export default function UserDetail() {
  const { id } = useParams()
  const { getUserById, loading, error, retry } = useUsers()
  const { getPostsByUser, loading: loadingPosts, error: postsError, retry: retryPosts } = usePosts()

  if (loading) return <Loader text="Cargando usuario..." />
  if (error) return <ErrorState title="No pudimos cargar el usuario" onRetry={retry} />

  const user = getUserById(id)

  if (!user) {
    return (
      <>
        <title>Usuario no encontrado | Kodigo Posts</title>
        {backLink}
        <StatusMessage
          icon="users"
          title="Usuario no encontrado"
          message={`No existe un usuario con el id “${id}”. Vuelve a la lista y elige otro.`}
        />
      </>
    )
  }

  const userPosts = getPostsByUser(user.id)
  const { street, suite, city } = user.address

  const renderPosts = () => {
    if (loadingPosts) return <Loader text="Cargando publicaciones..." />
    if (postsError) return <ErrorState title="No pudimos cargar las publicaciones" onRetry={retryPosts} />

    return (
      <PostList
        posts={userPosts}
        showAuthor={false}
        emptyState={
          <StatusMessage
            title="Este usuario aún no tiene publicaciones"
            message="Cuando publique algo aparecerá aquí. Puedes crear la primera con «Nueva publicación»."
          />
        }
      />
    )
  }

  return (
    <>
      <title>{`${user.name} | Kodigo Posts`}</title>
      {backLink}

      <section className="card profile">
        <Avatar name={user.name} id={user.id} size="xl" />
        <div>
          <h1>{user.name}</h1>
          <p className="muted">@{user.username}</p>
        </div>

        <dl className="profile__info">
          <InfoItem icon="mail" label="Correo">
            <a href={`mailto:${user.email}`}>{user.email}</a>
          </InfoItem>
          <InfoItem icon="phone" label="Teléfono">
            {user.phone}
          </InfoItem>
          <InfoItem icon="globe" label="Sitio web">
            <a href={`https://${user.website}`} target="_blank" rel="noreferrer">
              {user.website}
            </a>
          </InfoItem>
          <InfoItem icon="building" label="Empresa">
            {user.company.name}
          </InfoItem>
          <InfoItem icon="mapPin" label="Dirección">
            {`${street}, ${suite}, ${city}`}
          </InfoItem>
        </dl>
      </section>

      <section>
        <div className="section-header">
          <div>
            <h2>Publicaciones de {user.name}</h2>
            {!loadingPosts && !postsError && (
              <p className="muted">{pluralize(userPosts.length, 'publicación', 'publicaciones')}</p>
            )}
          </div>
          <NewPostButton userId={user.id} />
        </div>
        {renderPosts()}
      </section>
    </>
  )
}
