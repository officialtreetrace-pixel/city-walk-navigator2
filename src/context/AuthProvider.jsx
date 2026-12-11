import { useMemo } from 'react'
import { AuthContext } from './auth-context'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { hashPassword } from '../utils/password'

// Demo-only auth: accounts live in this browser. A real app needs a server
// for password hashing, email verification and sessions.
export default function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage('cw_users', {})
  const [session, setSession] = useLocalStorage('cw_session', null)

  const value = useMemo(() => {
    const account = session ? users[session] : null
    return {
      user: account ? { email: session, name: account.name } : null,
      async signUp({ name, email, password }) {
        const key = email.trim().toLowerCase()
        if (users[key]) throw new Error('That email is already registered. Try signing in.')
        const hash = await hashPassword(password)
        setUsers({ ...users, [key]: { name: name.trim(), hash } })
        setSession(key)
      },
      async signIn({ email, password }) {
        const key = email.trim().toLowerCase()
        const hash = await hashPassword(password)
        if (!users[key] || users[key].hash !== hash) throw new Error('Incorrect email or password.')
        setSession(key)
      },
      signOut: () => setSession(null),
    }
  }, [users, session, setUsers, setSession])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
