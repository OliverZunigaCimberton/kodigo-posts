import { useState } from 'react'
import ErrorState from '../components/ErrorState'
import Loader from '../components/Loader'
import NewPostButton from '../components/NewPostButton'
import PageHeader from '../components/PageHeader'
import Pagination from '../components/Pagination'
import PostList from '../components/PostList'
import SearchBar from '../components/SearchBar'
import StatusMessage from '../components/StatusMessage'
import { usePosts } from '../hooks/usePosts'
import { useUsers } from '../hooks/useUsers'
import { pluralize } from '../utils/format'

const POSTS_PER_PAGE = 12

export default function Posts() {
  const { posts, loading, error, retry } = usePosts()
  const { users } = useUsers()
  const [search, setSearch] = useState('')
  const [userFilter, setUserFilter] = useState('')
  const [page, setPage] = useState(1)

  const term = search.trim().toLowerCase()
  const filteredPosts = posts.filter((post) => {
    const matchesUser = !userFilter || post.userId === Number(userFilter)
    const matchesText =
      post.title.toLowerCase().includes(term) || post.body.toLowerCase().includes(term)
    return matchesUser && matchesText
  })

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE))
  // Si se elimina el último post de la última página, se muestra la anterior en vez de una vacía
  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * POSTS_PER_PAGE
  const visiblePosts = filteredPosts.slice(start, start + POSTS_PER_PAGE)
  const hasFilters = term !== '' || userFilter !== ''

  const handleSearch = (value) => {
    setSearch(value)
    setPage(1)
  }

  const handleUserFilter = (event) => {
    setUserFilter(event.target.value)
    setPage(1)
  }

  const clearFilters = () => {
    setSearch('')
    setUserFilter('')
    setPage(1)
  }

  const handlePageChange = (newPage) => {
    setPage(newPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const emptyState = hasFilters ? (
    <StatusMessage
      icon="search"
      title="Sin resultados"
      message="Ninguna publicación coincide con la búsqueda o el autor seleccionado."
    >
      <button type="button" className="btn btn--outline" onClick={clearFilters}>
        Limpiar filtros
      </button>
    </StatusMessage>
  ) : (
    <StatusMessage
      title="No hay publicaciones disponibles"
      message="Todavía no hay publicaciones. Crea la primera con el botón «Nueva publicación»."
    />
  )

  const renderContent = () => {
    if (loading) return <Loader text="Cargando publicaciones..." />
    if (error) return <ErrorState title="No pudimos cargar las publicaciones" onRetry={retry} />

    return (
      <>
        {filteredPosts.length > 0 && (
          <p className="results-info">
            Mostrando {start + 1}–{start + visiblePosts.length} de{' '}
            {pluralize(filteredPosts.length, 'publicación', 'publicaciones')}
          </p>
        )}
        <PostList posts={visiblePosts} emptyState={emptyState} />
        <Pagination page={currentPage} totalPages={totalPages} onChange={handlePageChange} />
      </>
    )
  }

  return (
    <>
      <title>Publicaciones | Kodigo Posts</title>
      <PageHeader
        title="Publicaciones"
        description="Consulta, crea, edita y elimina publicaciones de los usuarios de JSONPlaceholder."
      >
        <NewPostButton onCreated={clearFilters} />
      </PageHeader>

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={handleSearch}
          label="Buscar publicaciones"
          placeholder="Buscar por título o contenido..."
        />
        <select
          className="select"
          value={userFilter}
          onChange={handleUserFilter}
          aria-label="Filtrar por autor"
        >
          <option value="">Todos los autores</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
      </div>

      {renderContent()}
    </>
  )
}
