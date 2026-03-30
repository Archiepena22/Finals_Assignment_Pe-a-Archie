import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

export default function SiteFooter() {
  const themeContext = useContext(ThemeContext)

  if (!themeContext) {
    throw new Error('ThemeContext is not available')
  }

  const { theme } = themeContext

  return (
    <footer className="site-footer">
      <p>Finals Assignment · Modular React Portfolio</p>
      <p>Theme: {theme} · © 2026 Archie Peña. All rights reserved.</p>
    </footer>
  )
}
