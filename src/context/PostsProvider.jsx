import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import * as api from '../api/jsonplaceholder'
import { withSpanishContent } from '../data/postContent'
import { PostsContext } from './PostsContext'

export default function PostsProvider({ children }) {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)
  // JSONPlaceholder responde siempre id 101 al crear, así que llevamos un contador propio
  const nextId = useRef(101)

  useEffect(() => {
    let ignore = false

    api
      .getPosts()
      .then((data) => {
        if (!ignore) setPosts(data.map(withSpanishContent))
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

  const getPostsByUser = useCallback(
    (userId) => posts.filter((post) => post.userId === Number(userId)),
    [posts],
  )

  const createPost = useCallback(async (newPost) => {
    const saved = await api.createPost(newPost)
    const post = { ...saved, id: nextId.current++, isLocal: true }
    setPosts((prev) => [post, ...prev])
    return post
  }, [])

  // Los posts creados en la sesión no existen en el servidor (un PUT respondería 500),
  // por eso esos solo se actualizan o eliminan en el estado
  const updatePost = useCallback(async (post, changes) => {
    const updated = post.isLocal
      ? { ...post, ...changes }
      : await api.updatePost(post.id, changes)
    setPosts((prev) => prev.map((p) => (p.id === post.id ? updated : p)))
    return updated
  }, [])

  const deletePost = useCallback(async (post) => {
    if (!post.isLocal) await api.deletePost(post.id)
    setPosts((prev) => prev.filter((p) => p.id !== post.id))
  }, [])

  const value = useMemo(
    () => ({ posts, loading, error, retry, getPostsByUser, createPost, updatePost, deletePost }),
    [posts, loading, error, retry, getPostsByUser, createPost, updatePost, deletePost],
  )

  return <PostsContext value={value}>{children}</PostsContext>
}
