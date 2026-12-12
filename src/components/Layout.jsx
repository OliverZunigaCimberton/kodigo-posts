import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import ScrollToTop from './ScrollToTop'

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="main container">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container">
          Proyecto final · Bootcamp Desarrollador Web Front-End 2 · Datos de{' '}
          <a href="https://jsonplaceholder.typicode.com" target="_blank" rel="noreferrer">
            JSONPlaceholder
          </a>
        </div>
      </footer>
    </>
  )
}
