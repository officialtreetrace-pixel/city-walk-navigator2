import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button'
import Field from '../ui/Field'
import PasswordStrength from './PasswordStrength'
import { useAuth } from '../../hooks/useAuth'
import { isStrong } from '../../utils/password'
import { isEmail } from '../../utils/validate'

const EMPTY = { name: '', email: '', password: '', confirm: '' }

function validate(mode, f) {
  const e = {}
  if (mode === 'signup' && !f.name.trim()) e.name = 'Enter your full name.'
  if (!isEmail(f.email)) e.email = 'Enter a valid email address.'
  if (mode === 'signup' && !isStrong(f.password)) e.password = 'Meet every password requirement below.'
  if (mode === 'signin' && !f.password) e.password = 'Enter your password.'
  if (mode === 'signup' && f.confirm !== f.password) e.confirm = 'The passwords do not match.'
  return e
}

export default function AuthForm() {
  const { signIn, signUp } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState('signup')
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [busy, setBusy] = useState(false)
  const up = mode === 'signup'

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  const switchMode = () => { setMode(up ? 'signin' : 'signup'); setErrors({}); setFormError('') }

  async function submit(e) {
    e.preventDefault()
    const found = validate(mode, form)
    setErrors(found)
    if (Object.keys(found).length) return
    setBusy(true)
    setFormError('')
    try {
      await (up ? signUp(form) : signIn(form))
      navigate('/', { replace: true })
    } catch (err) {
      setFormError(err.message)
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} noValidate className="stack">
      <h1 className="serif">{up ? 'Welcome' : 'Welcome back'}</h1>
      <p className="muted">{up ? 'Create your account to begin.' : 'Sign in to continue.'}</p>
      {up && <Field label="Full name" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} />}
      <Field label="Email address" type="email" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} />
      <Field label="Password" type="password" autoComplete={up ? 'new-password' : 'current-password'} value={form.password} onChange={set('password')} error={errors.password} />
      {up && <PasswordStrength password={form.password} />}
      {up && <Field label="Confirm password" type="password" autoComplete="new-password" value={form.confirm} onChange={set('confirm')} error={errors.confirm} />}
      {formError && <p className="error" role="alert">{formError}</p>}
      <Button type="submit" disabled={busy}>{busy ? 'Please wait…' : up ? 'Create account' : 'Sign in'}</Button>
      <p className="muted center">
        {up ? 'Already registered?' : 'New here?'}{' '}
        <button type="button" className="link" onClick={switchMode}>{up ? 'Sign in' : 'Create account'}</button>
      </p>
    </form>
  )
}
