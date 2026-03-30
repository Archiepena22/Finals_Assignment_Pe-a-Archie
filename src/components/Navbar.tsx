import { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { ThemeContext } from '../context/ThemeContext'
import type { Theme } from '../context/ThemeContext'

export default function Navbar() {
  const themeContext = useContext(ThemeContext)

  if (!themeContext) {
    throw new Error('ThemeContext is not available')
  }

  const { theme, setTheme } = themeContext

  const handleThemeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setTheme(event.target.value as Theme)
  }

  return (
    <header className="navbar">
      <div className="nav-content">
        <div className="brand">
          <span className="brand-mark">AP</span>
          <div>
            <p className="brand-title">Archie Peña</p>
            <p className="brand-subtitle">Frontend Builder</p>
          </div>
        </div>
        <div className="nav-actions">
          <nav className="nav-links">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
              end
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              About Me
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              Contact Me
            </NavLink>
          </nav>
          <div className="theme-switcher">
            <label htmlFor="theme-select">Theme</label>
            <select
              id="theme-select"
              value={theme}
              onChange={handleThemeChange}
            >
              <option value="light">Light</option>
              <option value="midnight">Midnight</option>
              <option value="emerald">Emerald</option>
              <option value="solar">Solar</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  )
}
