import { NavLink } from 'react-router-dom'
import Button from '../ui/Button'
import { useAuth } from '../../hooks/useAuth'

const LINKS = [['/', 'Home'], ['/explore', 'Explore'], ['/hotels', 'Hotels'], ['/shuttle', 'Shuttle'], ['/trip', 'Trip summary']]

export default function SiteHeader() {
  const { user, signOut } = useAuth()
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <NavLink to="/"><img src="/images/logo-white.png" alt="City Walk Navigator home" className="logo" /></NavLink>
        <div className="who"><span>{user.name}</span><Button variant="outline" onClick={signOut}>Sign out</Button></div>
      </div>
      <nav aria-label="Main" className="wrap nav">
        {LINKS.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
      </nav>
    </header>
  )
}
