import { Link } from 'react-router-dom'
import SiteFooter from '../components/SiteFooter'

export default function NotFound() {
  return (
    <div className="page-content not-found">
      <div className="not-found-card">
        <p className="eyebrow">404 Error</p>
        <h2>Page not found</h2>
        <p>
          The page you are looking for does not exist. Check the URL or return
          to the home page.
        </p>
        <Link className="primary-btn" to="/">
          Back to Home
        </Link>
      </div>
      <SiteFooter />
    </div>
  )
}
