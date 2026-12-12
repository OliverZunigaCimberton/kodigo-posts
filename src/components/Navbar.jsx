import { Link, NavLink } from 'react-router-dom'
import Icon from './Icon'

const links = [
  { to: '/', label: 'Inicio', icon: 'home' },
  { to: '/usuarios', label: 'Usuarios', icon: 'users' },
  { to: '/publicaciones', label: 'Publicaciones', icon: 'posts' },
]

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar__inner container" aria-label="Principal">
        <Link to="/" className="navbar__brand">
          <span className="navbar__logo">{'{ }'}</span>
          <span>
            Kodigo <strong>Posts</strong>
          </span>
        </Link>
        <ul className="navbar__links">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}
              >
                <Icon name={link.icon} size={18} />
                <span>{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
