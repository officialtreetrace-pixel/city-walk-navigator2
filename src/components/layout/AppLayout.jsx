import { Navigate, Outlet } from 'react-router-dom'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import VisitProvider from '../../context/VisitProvider'
import { useAuth } from '../../hooks/useAuth'

// Protected layout route: signed-out visitors are sent to /login.
export default function AppLayout() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return (
    <VisitProvider key={user.email} email={user.email}>
      <SiteHeader />
      <main className="wrap page"><Outlet /></main>
      <SiteFooter />
    </VisitProvider>
  )
}
