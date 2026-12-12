import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import PostsProvider from './context/PostsProvider'
import ToastProvider from './context/ToastProvider'
import UsersProvider from './context/UsersProvider'
import './index.css'

// Los datos viven en contextos para que lo creado o editado se vea igual en todas las vistas
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <UsersProvider>
          <PostsProvider>
            <App />
          </PostsProvider>
        </UsersProvider>
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
)
