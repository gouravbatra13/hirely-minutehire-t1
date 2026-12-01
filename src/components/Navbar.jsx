import { useState, useEffect, useRef } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import './Navbar.css'

export function HirelyLogo({ size = 28 }) {
  return (
    <span className="hirely-logo-mark" style={{ width: size, height: size }}>
      <svg
        width={Math.round(size * 0.62)}
        height={Math.round(size * 0.62)}
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
      >
        <rect x="2" y="3" width="7" height="5.5" rx="1.8" fill="#1c2035" />
        <rect x="11" y="3" width="7" height="5.5" rx="1.8" fill="#1c2035" />
        <rect x="6.5" y="7" width="7" height="10" rx="2" fill="#1c2035" />
      </svg>
    </span>
  )
}

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef(null)
  const closeTimeoutRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleMouseEnter = (menu) => {
    if (window.innerWidth <= 960) return
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current)
    setOpenMenu(menu)
  }

  const handleMouseLeave = () => {
    if (window.innerWidth <= 960) return
    closeTimeoutRef.current = setTimeout(() => {
      setOpenMenu(null)
    }, 120)
  }

  const toggleMenu = (menu) => {
    setOpenMenu((prev) => (prev === menu ? null : menu))
  }

  const closeMenus = () => {
    setOpenMenu(null)
    setMobileOpen(false)
  }

  return (
    <header className="site-header" ref={navRef}>
      <nav className="navbar" aria-label="Main navigation">
        <a href="#top" className="logo" onClick={closeMenus}>
          <HirelyLogo size={28} />
          <span>Hirely</span>
        </a>

        <button
          type="button"
          className="mobile-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`nav-center ${mobileOpen ? 'mobile-active' : ''}`}>
          <div
            className="nav-item"
            onMouseEnter={() => handleMouseEnter('home')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              className="nav-link"
              onClick={() => toggleMenu('home')}
              aria-expanded={openMenu === 'home'}
            >
              <span>Home</span>
              <ChevronDown
                size={15}
                strokeWidth={1.8}
                className={`nav-chevron ${openMenu === 'home' ? 'rotated' : ''}`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'home' && (
                <motion.div
                  className="home-dropdown"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                >
                  <a href="#top" onClick={closeMenus}>
                    Home V1
                  </a>
                  <a href="#top" onClick={closeMenus}>
                    Home V2
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div
            className="nav-item"
            onMouseEnter={() => handleMouseEnter('pages')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              className="nav-link"
              onClick={() => toggleMenu('pages')}
              aria-expanded={openMenu === 'pages'}
            >
              <span>Pages</span>
              <ChevronDown
                size={15}
                strokeWidth={1.8}
                className={`nav-chevron ${openMenu === 'pages' ? 'rotated' : ''}`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'pages' && (
                <motion.div
                  className="mega-menu"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                >
                  <div className="mega-column">
                    <h4>Pages</h4>
                    <a href="#top" className="mega-active" onClick={closeMenus}>
                      Home V1
                    </a>
                    <a href="#top" onClick={closeMenus}>
                      Home V2
                    </a>
                    <a href="#features" onClick={closeMenus}>
                      Feature
                    </a>
                    <a href="#testimonial" onClick={closeMenus}>
                      Company
                    </a>
                    <a href="#operations" onClick={closeMenus}>
                      Article
                    </a>
                  </div>

                  <div className="mega-column">
                    <h4>Inner Pages</h4>
                    <a href="#payroll" onClick={closeMenus}>
                      Pricing
                    </a>
                    <a href="#faq" onClick={closeMenus}>
                      Article Single
                    </a>
                    <a href="#contact" onClick={closeMenus}>
                      Contact
                    </a>
                  </div>

                  <div className="mega-column">
                    <h4>Utility Pages</h4>
                    <a href="#top" className="utility-link" onClick={closeMenus}>
                      404
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a href="#features" className="nav-link" onClick={closeMenus}>
            Features
          </a>
          <a href="#testimonial" className="nav-link" onClick={closeMenus}>
            Company
          </a>
          <a href="#faq" className="nav-link" onClick={closeMenus}>
            Resources
          </a>

          <div className="mobile-only-actions">
            <a href="#payroll" className="pricing-link" onClick={closeMenus}>
              Pricing
            </a>
            <a href="#contact" className="contact-btn" onClick={closeMenus}>
              Contact
            </a>
          </div>
        </div>

        <div className="nav-actions">
          <a href="#payroll" className="pricing-link">
            Pricing
          </a>
          <a href="#contact" className="contact-btn">
            Contact
          </a>
        </div>
      </nav>
    </header>
  )
}
