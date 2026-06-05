import { NavLink } from 'react-router-dom'
import { navItems } from '../data/siteContent'

function GameLayout({ children }) {
  return (
    <div className="game-shell">
      <div className="game-shell__backdrop" />
      <header className="game-topbar">
        <NavLink to="/" className="brand-mark">
          <span className="brand-mark__badge">PX</span>
          <div>
            <strong>Battleship Code Arena</strong>
            <p>Competition Command Deck</p>
          </div>
        </NavLink>

        <nav className="game-nav" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `game-nav__link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      {children}
    </div>
  )
}

export default GameLayout
