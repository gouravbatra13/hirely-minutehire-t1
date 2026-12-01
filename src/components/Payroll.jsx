import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  Search,
  LayoutDashboard,
  CalendarDays,
  Clock3,
  FolderKanban,
  Users,
  SlidersHorizontal,
  UserRound,
  FileText,
  ChevronRight,
  Check,
} from 'lucide-react'
import { HirelyLogo } from './Navbar'
import HirelyButton from './HirelyButton'

const partnerLogos = [
  { name: 'acts', style: 'bold-dot' },
  { name: 'exon', style: 'arrow' },
  { name: 'elio', style: 'chevron' },
  { name: 'relax.', style: 'light' },
  { name: 'olab', style: 'mark' },
  { name: 'attracts', style: 'bold-dot' },
]

function PartnerMark({ item }) {
  return (
    <span className="partner-logo-item">
      {item.style === 'arrow' && (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M2 2L14 7L8 9L6 14L2 2Z" fill="#1c2035" />
        </svg>
      )}
      {item.style === 'chevron' && <span className="partner-chevron">‹</span>}
      {item.style === 'mark' && (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <rect x="1" y="2" width="5" height="10" rx="1" fill="#1c2035" />
          <rect x="8" y="5" width="5" height="7" rx="1" fill="#1c2035" />
        </svg>
      )}
      <span className={item.style === 'light' ? 'partner-light' : ''}>{item.name}</span>
      {item.style === 'bold-dot' && <span className="partner-dot">⊙</span>}
    </span>
  )
}

export default function Payroll() {
  const [paid, setPaid] = useState(false)

  return (
    <section className="payroll-section" id="payroll">
      <div className="payroll-heading">
        <motion.span
          className="section-eyebrow"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          APP
        </motion.span>
        <motion.h2
          className="section-h2"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          Make payroll a
          <br />
          breeze.
        </motion.h2>
        <motion.p
          className="payroll-subtitle"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          Hirely connects with the tools you already
          <br className="desktop-br" /> use to make payroll a breeze.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <HirelyButton href="#contact" variant="dark">
            Try Hirely
          </HirelyButton>
        </motion.div>
      </div>

      <div className="payroll-grid">
        {/* Left Card: Tim David (Static outer card, animated inner elements) */}
        <article className="payroll-card payroll-card-light">
          <motion.div
            className="payroll-profile-box"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="payroll-profile-header">
              <div className="payroll-avatar">TD</div>
              <div>
                <strong>Tim David</strong>
                <span>Designer</span>
              </div>
            </div>

            <div className="payroll-salary-box">
              <div className="payroll-salary-row">
                <span>Base Salary</span>
                <strong>$1,800</strong>
              </div>
              <div className="payroll-salary-row">
                <span>Pay</span>
                <strong>$1,500</strong>
              </div>
              <div className="payroll-contact-row">
                <Mail size={13} />
                <span>tim.david@hirely.com</span>
              </div>
              <div className="payroll-contact-row">
                <Phone size={13} />
                <span>+3 (647) 748-764</span>
              </div>
            </div>

            <button
              type="button"
              className={`payroll-pay-btn ${paid ? 'paid' : ''}`}
              onClick={() => setPaid((prev) => !prev)}
            >
              {paid ? (
                <>
                  <Check size={14} /> Paid
                </>
              ) : (
                'Pay Now'
              )}
            </button>
          </motion.div>

          <motion.div
            className="payroll-card-copy"
            initial={{ opacity: 0, y: 90 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3>Accurate &amp; timely payments</h3>
            <p>
              Automatically calculate salaries, deductions, and bonuses to
              ensure employees.
            </p>
          </motion.div>
        </article>

        {/* Right Card: Compliance + Dashboard Preview (Static outer card, animated inner elements) */}
        <article className="payroll-card payroll-card-mint">
          <motion.div
            className="payroll-mini-dash"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="payroll-mini-sidebar">
              <div className="payroll-mini-brand">
                <HirelyLogo size={18} />
                <span>Hirely</span>
              </div>
              <div className="payroll-mini-label">MAIN</div>
              <div className="payroll-mini-item active">
                <LayoutDashboard size={12} />
                <span>Dashboard</span>
                <ChevronRight size={11} />
              </div>
              <div className="payroll-mini-item">
                <CalendarDays size={12} />
                <span>Calendar</span>
              </div>
              <div className="payroll-mini-item">
                <Clock3 size={12} />
                <span>Time Off</span>
              </div>
              <div className="payroll-mini-item">
                <FolderKanban size={12} />
                <span>Projects</span>
              </div>
              <div className="payroll-mini-item">
                <Users size={12} />
                <span>Teams</span>
              </div>
              <div className="payroll-mini-item">
                <SlidersHorizontal size={12} />
                <span>Integrations</span>
              </div>
              <div className="payroll-mini-item">
                <UserRound size={12} />
                <span>Employee</span>
              </div>
              <div className="payroll-mini-item">
                <FileText size={12} />
                <span>Documents</span>
              </div>
            </div>

            <div className="payroll-mini-main">
              <div className="payroll-mini-search">
                <Search size={12} />
                <span>Search here...</span>
                <kbd>⌘K</kbd>
              </div>

              <div className="payroll-mini-kpis">
                <div className="payroll-mini-kpi">
                  <div className="payroll-mini-kpi-top">
                    <span className="mini-icon purple">
                      <Users size={12} />
                    </span>
                    <svg viewBox="0 0 48 18" className="mini-spark" aria-hidden="true">
                      <polyline
                        points="0,15 10,10 18,13 28,6 38,9 48,2"
                        fill="none"
                        stroke="#22c55e"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <strong>
                    453 <small>Employee</small>
                  </strong>
                  <span>+10 from last week</span>
                </div>

                <div className="payroll-mini-kpi">
                  <div className="payroll-mini-kpi-top">
                    <span className="mini-icon blue">
                      <Clock3 size={12} />
                    </span>
                    <svg viewBox="0 0 48 18" className="mini-spark" aria-hidden="true">
                      <polyline
                        points="0,4 10,14 20,7 30,16 40,9 48,14"
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <strong>
                    30 day <small>Time to hire</small>
                  </strong>
                  <span>+10 from last week</span>
                </div>
              </div>

              <div className="payroll-mini-chart">
                <div className="payroll-mini-chart-head">
                  <strong>Enrollment Statistics</strong>
                  <div className="payroll-mini-legend">
                    <span>
                      <i className="dot-indigo" /> UI Designer
                    </span>
                    <span>
                      <i className="dot-soft" /> Project Manager
                    </span>
                  </div>
                </div>
                <div className="payroll-mini-bars">
                  {[62, 48, 74, 54, 82, 60, 70].map((h, i) => (
                    <div className="payroll-mini-bar-col" key={i}>
                      <motion.span
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.6,
                          delay: 0.15 + i * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="payroll-mini-fade" />
          </motion.div>

          <div className="payroll-mint-footer">
            <motion.div
              className="payroll-card-copy"
              initial={{ opacity: 0, y: 90 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3>Compliance made easy</h3>
              <p>
                Stay aligned with local tax laws and labor regulations through
                built-in compliance features.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <HirelyButton href="#contact" variant="white">
                Try Hirely
              </HirelyButton>
            </motion.div>
          </div>
        </article>
      </div>

      {/* Partner Marquee */}
      <div className="partners-marquee-block">
        <p className="partners-label">Connect 4,200+ High performing team</p>
        <div className="partners-marquee-viewport">
          <div className="partners-marquee-track">
            {[...partnerLogos, ...partnerLogos].map((item, index) => (
              <PartnerMark key={`${item.name}-${index}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
