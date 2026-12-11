import { Navigate } from 'react-router-dom'
import AuthForm from '../components/features/AuthForm'
import { useAuth } from '../hooks/useAuth'

export default function LoginPage() {
  const { user } = useAuth()
  if (user) return <Navigate to="/" replace />
  return (
    <div className="auth">
      <aside className="auth-side">
        <img src="/images/logo-white.png" alt="City Walk Navigator" />
        <p className="serif">Step into tomorrow.</p>
        <p>Your guide to every corner of City Walk Abuja.</p>
      </aside>
      <main className="auth-main"><AuthForm /></main>
    </div>
  )
}
