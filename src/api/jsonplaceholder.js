import axios from 'axios'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
})

export async function getUsers() {
  const { data } = await api.get('/users')
  return data
}

export async function getPosts() {
  const { data } = await api.get('/posts')
  return data
}

export async function createPost(post) {
  const { data } = await api.post('/posts', post)
  return data
}

export async function updatePost(id, post) {
  const { data } = await api.put(`/posts/${id}`, { id, ...post })
  return data
}

export async function deletePost(id) {
  await api.delete(`/posts/${id}`)
}
