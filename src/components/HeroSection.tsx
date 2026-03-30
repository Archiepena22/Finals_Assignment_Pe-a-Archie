import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

export default function HeroSection() {
  const themeContext = useContext(ThemeContext)

  if (!themeContext) {
    throw new Error('ThemeContext is not available')
  }

  const { theme } = themeContext

  const themeLabel =
    theme === 'midnight'
      ? 'Midnight'
      : theme === 'emerald'
        ? 'Emerald'
        : theme === 'solar'
          ? 'Solar'
          : 'Light'

  return (
    <section className="hero">
      <div>
        <h2>Building thoughtful interfaces for modern users.</h2>
        <p>
          I focus on clean structure, meaningful interactions, and reusable
          components that scale across projects.
        </p>
        <div className="hero-actions">
          <button className="primary-btn">View Projects</button>
          <button className="ghost-btn">Download CV</button>
        </div>
      </div>
      <div className="hero-card">
        <p className="card-label">Currently learning</p>
        <h3>React + TypeScript</h3>
        <p>
          Exploring routing, forms, and component design while shipping small
          products every week.
        </p>
        <p className="theme-note">Active theme: {themeLabel}</p>
        <div className="chip-row">
          <span className="chip">Vite</span>
          <span className="chip">Router</span>
          <span className="chip">Hooks</span>
        </div>
      </div>
    </section>
  )
}
