import { useCallback, useEffect, useMemo, useState } from 'react'
import { getUsers } from '../api/jsonplaceholder'
import { UsersContext } from './UsersContext'

export default function UsersProvider({ children }) {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    // Evita guardar una respuesta vieja si el efecto se limpia antes de que llegue
    let ignore = false

    getUsers()
      .then((data) => {
        if (!ignore) setUsers(data)
      })
      .catch((err) => {
        if (!ignore) setError(err)
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [attempt])

  const retry = useCallback(() => {
    setError(null)
    setLoading(true)
    setAttempt((n) => n + 1)
  }, [])

  const getUserById = useCallback(
    (id) => users.find((user) => user.id === Number(id)),
    [users],
  )

  const value = useMemo(
    () => ({ users, loading, error, retry, getUserById }),
    [users, loading, error, retry, getUserById],
  )

  return <UsersContext value={value}>{children}</UsersContext>
}
