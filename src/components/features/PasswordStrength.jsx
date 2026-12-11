import { PASSWORD_RULES, strengthLevel } from '../../utils/password'

const LABELS = ['Use 10+ characters with a mix', 'Weak', 'Fair', 'Good', 'Strong']
const COLOURS = ['#e5e0d8', '#c0392b', '#e8a317', '#7aa33a', '#1e7d3a']

export default function PasswordStrength({ password }) {
  const level = strengthLevel(password)
  return (
    <div className="strength">
      <div className="bars" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => <span key={n} style={{ background: n <= level ? COLOURS[level] : COLOURS[0] }} />)}
      </div>
      <p role="status">Password strength: {LABELS[level]}</p>
      <ul>
        {PASSWORD_RULES.map((r) => {
          const ok = r.test(password)
          return <li key={r.id} className={ok ? 'ok' : ''}>{ok ? '✓' : '○'} {r.label}</li>
        })}
      </ul>
    </div>
  )
}
