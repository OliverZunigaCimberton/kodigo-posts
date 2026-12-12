import { useState } from 'react'
import ErrorState from '../components/ErrorState'
import Loader from '../components/Loader'
import PageHeader from '../components/PageHeader'
import SearchBar from '../components/SearchBar'
import StatusMessage from '../components/StatusMessage'
import UserCard from '../components/UserCard'
import { usePosts } from '../hooks/usePosts'
import { useUsers } from '../hooks/useUsers'

export default function Users() {
  const { users, loading, error, retry } = useUsers()
  const { getPostsByUser, loading: loadingPosts } = usePosts()
  const [search, setSearch] = useState('')

  const term = search.trim().toLowerCase()
  const filteredUsers = users.filter((user) =>
    [user.name, user.email, user.company.name].some((field) => field.toLowerCase().includes(term)),
  )

  const renderContent = () => {
    if (loading) return <Loader text="Cargando usuarios..." />
    if (error) return <ErrorState title="No pudimos cargar los usuarios" onRetry={retry} />
    if (users.length === 0) {
      return <StatusMessage title="No hay usuarios disponibles" message="La API no devolvió usuarios por ahora." />
    }
    if (filteredUsers.length === 0) {
      return (
        <StatusMessage icon="search" title="Sin resultados" message={`Ningún usuario coincide con “${search.trim()}”.`}>
          <button type="button" className="btn btn--outline" onClick={() => setSearch('')}>
            Limpiar búsqueda
          </button>
        </StatusMessage>
      )
    }

    return (
      <div className="user-grid">
        {filteredUsers.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            postCount={loadingPosts ? null : getPostsByUser(user.id).length}
          />
        ))}
      </div>
    )
  }

  return (
    <>
      <title>Usuarios | Kodigo Posts</title>
      <PageHeader
        title="Usuarios"
        description="Conoce a los usuarios de JSONPlaceholder y entra a sus publicaciones."
      />
      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          label="Buscar usuarios"
          placeholder="Buscar por nombre, correo o empresa..."
        />
      </div>
      {renderContent()}
    </>
  )
}
