import { useState } from 'react'
import Button from '../ui/Button'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { isEmail } from '../../utils/validate'

export default function NewsletterForm() {
  const [subs, setSubs] = useLocalStorage('cw_newsletter', [])
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState({ text: '', bad: false })

  function submit(e) {
    e.preventDefault()
    const clean = email.trim().toLowerCase()
    if (!isEmail(clean)) return setMsg({ text: 'Enter a valid email address.', bad: true })
    if (!subs.includes(clean)) setSubs([...subs, clean])
    setEmail('')
    setMsg({ text: 'Thank you! You are subscribed.', bad: false })
  }

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="news-email" className="sr">Email address for the newsletter</label>
      <div className="news-row">
        <input id="news-email" type="email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Button type="submit" variant="gold">Join</Button>
      </div>
      <p role="status" className={msg.bad ? 'news-msg bad' : 'news-msg'}>{msg.text}</p>
    </form>
  )
}
