import { useState } from 'react'
import { HirelyLogo } from './Navbar'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#top" className="footer-logo">
            <HirelyLogo size={26} />
            <span>Hirely</span>
          </a>

          <div className="footer-contact-info">
            <span className="footer-muted-label">Email</span>
            <a href="mailto:support@hirely.com" className="footer-email">
              support@hirely.com
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Pages</h4>
          <a href="#features">Features</a>
          <a href="#testimonial">Company</a>
          <a href="#operations">Article</a>
          <a href="#faq">Article Single</a>
          <a href="#payroll">Pricing</a>
        </div>

        <div className="footer-column footer-stacked-col">
          <div className="footer-subcol">
            <h4>Utility</h4>
            <a href="#top">404</a>
          </div>
          <div className="footer-subcol">
            <h4>Policy</h4>
            <a href="#contact">Privacy Policy</a>
            <a href="#contact">Terms &amp; Conditions</a>
          </div>
        </div>

        <div className="footer-newsletter">
          <h4>Newsletter</h4>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              aria-label="Email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (subscribed) setSubscribed(false)
              }}
              required
            />
            <button type="submit">
              {subscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </form>
          {subscribed && (
            <p className="newsletter-success">Thanks for subscribing!</p>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© Copyright Minute Hire | Hirely. All rights reserved.</p>
      </div>
    </footer>
  )
}
