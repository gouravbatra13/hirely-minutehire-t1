import { motion } from 'framer-motion'
import { Bell, Users } from 'lucide-react'
import { HirelyLogo } from './Navbar'
import HirelyButton from './HirelyButton'

const ease = [0.22, 1, 0.36, 1]

export default function Operations() {
  return (
    <section className="operations-section" id="operations">
      <div className="operations-heading">
        <motion.span
          className="section-eyebrow"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease }}
        >
          EXTRA FEATURES
        </motion.span>
        <motion.h2
          className="section-h2"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.06, ease }}
        >
          Seamless operations
          <br />
          and better outcomes.
        </motion.h2>
        <motion.p
          className="operations-subtitle"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.12, ease }}
        >
          Say goodbye to spreadsheets and scattered
          <br className="desktop-br" /> systems. Keep detailed employee records.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.18, ease }}
        >
          <HirelyButton href="#contact" variant="dark">
            Try Hirely
          </HirelyButton>
        </motion.div>
      </div>

      <div className="operations-grid">
        {/* Left Card: Smart Notifications & Reminders */}
        <article className="operation-card">
          <div className="operation-visual-box">
            <div className="notif-stack">
              <div className="notif-bell-badge">
                <Bell size={22} strokeWidth={1.8} />
                <span className="notif-red-dot" />
              </div>

              <div className="notif-back-layer" />

              <div className="notif-front-card">
                <div className="notif-lime-icon">
                  <Users size={16} />
                </div>
                <div className="notif-stat">
                  <strong>130</strong>
                  <span>Attendance</span>
                </div>
                <small>Dec 01, 2026</small>
              </div>
            </div>
          </div>

          <div className="operation-copy">
            <motion.span
              className="operation-pill"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease }}
            >
              Smarter
            </motion.span>
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease }}
            >
              Smart Notifications &amp; Reminders
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.16, ease }}
            >
              Stay ahead of critical tasks with automatic alerts and deadlines.
            </motion.p>
          </div>
        </article>

        {/* Right Card: Plug-and-play integrations (Continuous Orbital Rotation) */}
        <article className="operation-card">
          <div className="operation-visual-box">
            <div className="integrations-hub">
              <div className="hub-center-logo">
                <HirelyLogo size={116} />
              </div>

              <motion.div
                className="hub-orbit-ring"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              >
                <motion.div
                  className="hub-tile tile-tl"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                >
                  <span className="tile-elio">‹elio</span>
                </motion.div>

                <motion.div
                  className="hub-tile tile-tr"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                >
                  <svg width="18" height="18" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <rect x="1" y="2" width="5" height="10" rx="1" fill="#1c2035" />
                    <rect x="8" y="5" width="5" height="7" rx="1" fill="#1c2035" />
                  </svg>
                </motion.div>

                <motion.div
                  className="hub-tile tile-bl"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                >
                  <span className="tile-olab">olab</span>
                </motion.div>

                <motion.div
                  className="hub-tile tile-br"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                >
                  <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M2 2L14 7L8 9L6 14L2 2Z" fill="#1c2035" />
                  </svg>
                </motion.div>
              </motion.div>
            </div>
          </div>

          <div className="operation-copy">
            <motion.span
              className="operation-pill"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease }}
            >
              Integrates
            </motion.span>
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease }}
            >
              Plug-and-play integrations with your favorite tools
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.16, ease }}
            >
              Give employees control over their own data—from updating personal
              info to managing leave requests—all through a secure, intuitive
              portal.
            </motion.p>
          </div>
        </article>
      </div>
    </section>
  )
}
