import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Posts from './pages/Posts'
import UserDetail from './pages/UserDetail'
import Users from './pages/Users'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="usuarios" element={<Users />} />
        <Route path="usuarios/:id" element={<UserDetail />} />
        <Route path="publicaciones" element={<Posts />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
