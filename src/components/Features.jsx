import { useState, useRef } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
  SlidersHorizontal,
  ArrowDown,
  MoreVertical,
  Eye,
  MessageSquare,
  ArrowRight,
} from 'lucide-react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { HirelyLogo } from './Navbar'
import HirelyButton from './HirelyButton'

const featureTabs = [
  {
    id: 'workflows',
    title: 'Seamless workflows with Hirely',
    description:
      'Seamless Integration Across All HR Processes From recruitment to employee engagement, Hirely integrates all your HR processes into one platform.',
  },
  {
    id: 'unified',
    title: 'Unified HR Operations, Simplified',
    description:
      'Manage hiring, onboarding, payroll, and performance in one streamlined platform.',
  },
  {
    id: 'growing',
    title: 'Modern HR, Built for Growing Teams',
    description:
      'Scale your people operations with flexible tools designed to adapt as your company grows.',
  },
]

const months = ['January', 'February', 'March', 'April']

function CalendarVisual() {
  const [monthIdx, setMonthIdx] = useState(1)
  const hours = ['12 PM', '01 PM', '02 PM', '03 PM']

  return (
    <div className="kf-calendar-wrap">
      <div className="kf-calendar-toolbar">
        <button
          type="button"
          className="kf-cal-today"
          onClick={() => setMonthIdx(1)}
        >
          Today
        </button>
        <div className="kf-cal-month-group">
          <span className="kf-cal-month">{months[monthIdx]}</span>
          <button
            type="button"
            className="kf-cal-nav"
            aria-label="Previous month"
            onClick={() => setMonthIdx((i) => (i - 1 + months.length) % months.length)}
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            className="kf-cal-nav"
            aria-label="Next month"
            onClick={() => setMonthIdx((i) => (i + 1) % months.length)}
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="kf-cal-card">
        <div className="kf-cal-head">
          <div>All day</div>
          <div>Sun 14</div>
          <div>Mon 15</div>
        </div>

        <div className="kf-cal-body">
          <div className="kf-cal-times">
            {hours.map((h) => (
              <div key={h}>{h}</div>
            ))}
          </div>

          <div className="kf-cal-col">
            <motion.div
              className="kf-cal-event green"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <span className="kf-event-time">12 - 8.30pm</span>
              <strong>
                Review date
                <br />
                from work
              </strong>
              <span className="kf-event-tag">
                <i /> Accounting
              </span>
            </motion.div>
          </div>

          <div className="kf-cal-col">
            <motion.div
              className="kf-cal-event orange"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08 }}
            >
              <span className="kf-event-time">12 - 8.30pm</span>
              <strong>
                Create new
                <br />
                weekly report
              </strong>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

function EmployeeProfileVisual() {
  return (
    <div className="kf-profile-wrap">
        <div className="kf-profile-top-bar">
        <div className="kf-profile-top-left">
          <div>
            <strong>Project Management ›</strong>
            <small>60% Employee</small>
          </div>
        </div>
        <div className="kf-profile-top-right">
          <span>9</span>
          <SlidersHorizontal size={13} />
          <ArrowDown size={13} />
        </div>
      </div>

      <div className="kf-profile-card">
        <div className="kf-floating-badge">
          <HirelyLogo size={62} />
        </div>

        <div className="kf-avatar-circle">HJ</div>
        <h4>Harder Joss</h4>
        <span className="kf-role">UI Designer</span>

        <div className="kf-profile-meta">
          <div>
            <small>Department</small>
            <strong>Design Team</strong>
          </div>
          <div>
            <small>Hired Date</small>
            <strong>04 Feb, 2024</strong>
          </div>
        </div>

        <div className="kf-profile-divider" />

        <div className="kf-profile-contact">
          <div>
            <Mail size={14} />
            <span>joss@gmail.com</span>
          </div>
          <div>
            <Phone size={14} />
            <span>+3 (647) 748-764</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function WebsiteDesignVisual() {
  return (
    <div className="kf-web-wrap">
      <div className="kf-web-card">
        <div className="kf-web-floating-badge">
          <HirelyLogo size={62} />
        </div>

        <div className="kf-web-top">
          <span className="kf-web-pill">UI Designer</span>
          <MoreVertical size={16} className="kf-web-more" />
        </div>

        <h4 className="kf-web-title">Website Design</h4>
        <p className="kf-web-desc">
          These project will need a new brand ui/ux identify where they will get
          recognise.
        </p>

        <div className="kf-web-preview">
          <div className="kf-web-tilt-grid">
            <div className="kf-tilt-card balance">
              <small>Total Balance</small>
              <strong>$1,785.09</strong>
              <span className="kf-tilt-blue-btn">
                <ArrowRight size={11} />
              </span>
            </div>
            <div className="kf-tilt-card checking">
              <div className="kf-tilt-row">
                <span className="kf-tilt-dot" />
                <div>
                  <strong>Checking 9234</strong>
                  <small>Available Balance</small>
                </div>
              </div>
              <div className="kf-tilt-row">
                <span className="kf-tilt-dot alt" />
                <div>
                  <strong>Checking 9234</strong>
                  <small>Savings Account</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="kf-web-footer">
          <div className="kf-web-avatars">
            <span style={{ background: '#fde68a' }}>AK</span>
            <span style={{ background: '#bfdbfe' }}>MJ</span>
            <span style={{ background: '#fbcfe8' }}>SR</span>
          </div>
          <div className="kf-web-stats">
            <span>
              <Eye size={13} /> 6
            </span>
            <span>
              <MessageSquare size={13} /> 3
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Features() {
  const [activeIdx, setActiveIdx] = useState(0)
  const trackRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (typeof window !== 'undefined' && window.innerWidth <= 1024) return
    const nextIdx = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2
    setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx))
  })

  return (
    <section className="features-section" id="features" ref={trackRef}>
      <div className="features-sticky-frame">
        <div className="features-container">
          <motion.div
            className="features-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <span className="section-eyebrow">Key Features</span>

            <h2 className="section-h2">
              Hirely to match your HR
              <br />
              and payroll needs.
            </h2>

            <p className="features-subtitle">
              Concepts to fit your HR management app
            </p>

            <HirelyButton href="#contact" variant="dark">
              Try Hirely
            </HirelyButton>

            <div className="features-tabs" role="tablist" aria-label="Key features">
              {featureTabs.map((tab, index) => {
                const isActive = activeIdx === index
                return (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    key={tab.id}
                    className={`feature-tab-item ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveIdx(index)}
                  >
                    <h3>{tab.title}</h3>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                        >
                          {tab.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            className="features-right"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={featureTabs[activeIdx].id}
                className="features-visual-stage"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
              >
                {activeIdx === 0 && <CalendarVisual />}
                {activeIdx === 1 && <WebsiteDesignVisual />}
                {activeIdx === 2 && <EmployeeProfileVisual />}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
