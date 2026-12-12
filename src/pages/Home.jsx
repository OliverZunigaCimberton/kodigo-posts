import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import { usePosts } from '../hooks/usePosts'
import { useUsers } from '../hooks/useUsers'

export default function Home() {
  const { users, loading: loadingUsers } = useUsers()
  const { posts, loading: loadingPosts } = usePosts()

  const companies = new Set(users.map((user) => user.company.name)).size
  const stats = [
    { label: 'Usuarios', value: users.length, loading: loadingUsers, icon: 'users' },
    { label: 'Publicaciones', value: posts.length, loading: loadingPosts, icon: 'posts' },
    { label: 'Empresas', value: companies, loading: loadingUsers, icon: 'building' },
  ]

  return (
    <>
      <title>Inicio | Kodigo Posts</title>

      <section className="hero">
        <span className="hero__eyebrow">React + JSONPlaceholder</span>
        <h1>Explora usuarios y gestiona sus publicaciones</h1>
        <p>
          Consulta a los usuarios de la API, revisa lo que publicó cada uno y crea, edita o
          elimina publicaciones desde una interfaz sencilla.
        </p>
        <div className="hero__actions">
          <Link to="/usuarios" className="btn btn--primary btn--lg">
            <Icon name="users" />
            Ver usuarios
          </Link>
          <Link to="/publicaciones" className="btn btn--outline btn--lg">
            <Icon name="posts" />
            Ver publicaciones
          </Link>
        </div>
      </section>

      <section className="stats" aria-label="Resumen de datos">
        {stats.map((stat) => (
          <div key={stat.label} className="card stat">
            <span className="stat__icon">
              <Icon name={stat.icon} size={22} />
            </span>
            <div>
              <p className="stat__value">{stat.loading ? '—' : stat.value}</p>
              <p className="stat__label">{stat.label}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="features">
        <Link to="/usuarios" className="card feature-card">
          <span className="feature-card__icon">
            <Icon name="users" size={22} />
          </span>
          <h2>Usuarios</h2>
          <p>Nombre, correo y empresa de cada usuario, con acceso directo a sus publicaciones.</p>
          <span className="feature-card__link">
            Ir a usuarios <Icon name="arrowRight" size={16} />
          </span>
        </Link>
        <Link to="/publicaciones" className="card feature-card">
          <span className="feature-card__icon">
            <Icon name="posts" size={22} />
          </span>
          <h2>Publicaciones</h2>
          <p>Busca, filtra por autor y crea, edita o elimina publicaciones con formularios validados.</p>
          <span className="feature-card__link">
            Ir a publicaciones <Icon name="arrowRight" size={16} />
          </span>
        </Link>
      </section>
    </>
  )
}
