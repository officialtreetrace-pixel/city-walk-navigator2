import { Link } from 'react-router-dom'
import NewsletterForm from '../features/NewsletterForm'
import { CONTACT } from '../../constants'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <img src="/images/logo-white.png" alt="City Walk Navigator" className="logo" />
          <p>A city within a city, where business, lifestyle, culture, community and innovation meet beside Aso Rock.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>
            <li><Link to="/places/experience-centre">The Experience Centre</Link></li>
            <li><Link to="/places/indoor-arena">Indoor Arena</Link></li>
            <li><Link to="/places/tallest-tower">The Tower</Link></li>
            <li><Link to="/places/acw-boulevard">ACW Boulevard</Link></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={CONTACT.site} target="_blank" rel="noopener noreferrer">www.abujacitywalk.com</a></li>
            <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li>Abuja, Nigeria</li>
          </ul>
        </div>
        <div>
          <h2>Newsletter</h2>
          <NewsletterForm />
        </div>
      </div>
      <p className="legal">Developed by Link · Designed by Benoy · © 2026 City Walk Abuja. All rights reserved.</p>
    </footer>
  )
}
