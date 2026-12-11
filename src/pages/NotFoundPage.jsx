import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="wrap page center">
      <h1 className="serif">Page not found</h1>
      <p>That page does not exist.</p>
      <Link className="btn btn-primary" to="/">Go home</Link>
    </div>
  )
}
