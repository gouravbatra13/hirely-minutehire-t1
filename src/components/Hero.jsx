import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import {
  Search,
  Bell,
  Gift,
  LayoutDashboard,
  CalendarDays,
  Clock3,
  FolderKanban,
  Users,
  SlidersHorizontal,
  UserRound,
  FileText,
  GraduationCap,
  ChevronRight,
  MoreHorizontal,
  Sparkles,
  CheckCircle2,
  UserCheck,
} from 'lucide-react'
import { HirelyLogo } from './Navbar'

const kpis = [
  {
    icon: Users,
    tone: 'purple',
    value: '453',
    label: 'Employee',
    trend: '+10 from last week',
    points: '0,21 10,15 20,18 32,9 44,13 56,3',
    stroke: '#22c55e',
  },
  {
    icon: Clock3,
    tone: 'blue',
    value: '30 day',
    label: 'Time to hire',
    trend: '+10 from last week',
    points: '0,6 12,18 22,10 34,21 44,12 56,19',
    stroke: '#ef4444',
  },
  {
    icon: UserCheck,
    tone: 'teal',
    value: '234',
    label: 'Attendance',
    trend: '+10 from last week',
    points: '0,20 12,14 22,17 34,8 44,12 56,3',
    stroke: '#22c55e',
  },
  {
    icon: SlidersHorizontal,
    tone: 'pink',
    value: '2.32%',
    label: 'Performance',
    trend: '+10 from last week',
    points: '0,19 12,11 22,15 34,6 44,11 56,4',
    stroke: '#22c55e',
  },
]

const monthlyBars = [
  { month: 'Jan', h: 82 },
  { month: 'Feb', h: 82 },
  { month: 'Mar', h: 52 },
  { month: 'Apr', h: 66 },
  { month: 'May', h: 82 },
  { month: 'Jun', h: 82 },
  { month: 'Jul', h: 82 },
  { month: 'Aug', h: 82 },
  { month: 'Sep', h: 78 },
  { month: 'Oct', h: 82 },
  { month: 'Nov', h: 82 },
  { month: 'Dec', h: 48 },
]

const timeRows = [
  { name: 'Alex Hales', start: '9:00', end: '10:00', initials: 'AH', tone: 'green', bg: '#fde68a' },
  { name: 'Azam Khan', start: '6:00', end: '8:00', initials: 'AK', tone: 'green', bg: '#bfdbfe' },
  { name: 'Shadab', start: '5:30', end: '7:00', initials: 'SH', tone: 'green', bg: '#fbcfe8' },
  { name: 'Naseem', start: '9:30', end: '10:00', initials: 'NS', tone: 'red', bg: '#ddd6fe' },
  { name: 'Colin Munro', start: '4:00', end: '9:00', initials: 'CM', tone: 'red', bg: '#fed7aa' },
]

const attendanceRows = [
  { name: 'Herry Kane', project: 'Roderice', progress: 75, status: 'Completed', tone: 'green', bg: '#fbcfe8', initials: 'HK' },
  { name: 'Herry Brooks', project: 'Backince', progress: 50, status: 'In Progress', tone: 'orange', bg: '#fde68a', initials: 'HB' },
  { name: 'Ross Teylar', project: 'UI Design', progress: 25, status: 'In Progress', tone: 'orange', bg: '#ddd6fe', initials: 'RT' },
  { name: 'Alex Ross', project: 'Management', progress: 100, status: 'Completed', tone: 'green', bg: '#fed7aa', initials: 'AR' },
]

function Sparkline({ points, stroke }) {
  return (
    <svg className="dash-sparkline" viewBox="0 0 56 24" aria-hidden="true">
      <polyline
        points={points}
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function HeroDashboard() {
  const { scrollY } = useScroll()

  const rawRotateX = useTransform(scrollY, [0, 750], [30, 0])
  const rotateX = useSpring(rawRotateX, { stiffness: 140, damping: 26, mass: 0.4 })

  return (
    <div className="hero-dashboard-stage">
      <motion.div
        className="hero-dashboard-frame"
        style={{
          transformPerspective: 1200,
          rotateX,
        }}
      >
        <div className="dash-shell">
          {/* Sidebar */}
          <aside className="dash-sidebar">
            <div className="dash-brand">
              <HirelyLogo size={22} />
              <span>Hirely</span>
            </div>

            <div className="dash-nav-label">MAIN</div>

            <nav className="dash-nav" aria-label="Dashboard preview navigation">
              <div className="dash-nav-item active">
                <LayoutDashboard size={14} />
                <span>Dashboard</span>
                <ChevronRight size={13} className="dash-nav-chevron" />
              </div>
              <div className="dash-nav-item">
                <CalendarDays size={14} />
                <span>Calendar</span>
              </div>
              <div className="dash-nav-item">
                <Clock3 size={14} />
                <span>Time Off</span>
              </div>
              <div className="dash-nav-item">
                <FolderKanban size={14} />
                <span>Projects</span>
              </div>
              <div className="dash-nav-item">
                <Users size={14} />
                <span>Teams</span>
              </div>
              <div className="dash-nav-item">
                <SlidersHorizontal size={14} />
                <span>Integrations</span>
              </div>
              <div className="dash-nav-item">
                <UserRound size={14} />
                <span>Employee</span>
              </div>
              <div className="dash-nav-item">
                <FileText size={14} />
                <span>Documents</span>
              </div>
              <div className="dash-nav-item">
                <GraduationCap size={14} />
                <span>Courses</span>
                <span className="dash-shortcut">⌘3</span>
              </div>
            </nav>

            <div className="dash-upgrade-card">
              <strong>Upgrade your plan</strong>
              <p>
                Your trial plan ends in 12 days. Upgrade your plan and unlock full potential!
              </p>
              <div className="dash-upgrade-bar">
                <span />
              </div>
              <div className="dash-upgrade-btn">
                See plans <Sparkles size={11} />
              </div>
            </div>

            <div className="dash-user">
              <span className="dash-user-avatar">EP</span>
              <span className="dash-user-name">Emon pixels</span>
              <CheckCircle2 size={13} className="dash-verified" />
            </div>
          </aside>

          {/* Main Dashboard Area */}
          <div className="dash-main">
            <div className="dash-topbar">
              <div className="dash-search">
                <Search size={14} />
                <span>Search here...</span>
                <kbd>⌘K</kbd>
              </div>

              <div className="dash-topbar-actions">
                <div className="dash-bell-btn">
                  <Bell size={14} />
                </div>
                <div className="dash-earn-btn">
                  <Gift size={13} />
                  <span>Earn $90</span>
                </div>
              </div>
            </div>

            {/* KPI Row */}
            <div className="dash-kpis">
              {kpis.map((item) => {
                const Icon = item.icon
                return (
                  <div className="dash-kpi-card" key={item.label}>
                    <div className="dash-kpi-top">
                      <span className={`dash-kpi-icon ${item.tone}`}>
                        <Icon size={14} />
                      </span>
                      <Sparkline points={item.points} stroke={item.stroke} />
                    </div>
                    <div className="dash-kpi-value">
                      <strong>{item.value}</strong>
                      <span>{item.label}</span>
                    </div>
                    <div className="dash-kpi-trend">{item.trend}</div>
                  </div>
                )
              })}
            </div>

            {/* Middle Row: Bar Chart + Time List */}
            <div className="dash-mid-grid">
              <div className="dash-chart-card">
                <div className="dash-chart-body">
                  <div className="dash-yaxis">
                    <span>20</span>
                    <span>10</span>
                    <span>0</span>
                  </div>
                  <div className="dash-bars">
                    {monthlyBars.map((bar) => (
                      <div className="dash-bar-col" key={bar.month}>
                        <div className="dash-bar-track">
                          <div className="dash-bar-fill" style={{ height: `${bar.h}%` }} />
                        </div>
                        <span>{bar.month}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="dash-time-card">
                {timeRows.map((row) => (
                  <div className="dash-time-row" key={row.name}>
                    <div className="dash-time-person">
                      <span className="dash-mini-avatar" style={{ background: row.bg }}>
                        {row.initials}
                      </span>
                      <span>{row.name}</span>
                    </div>
                    <span className="dash-time-val">{row.start}</span>
                    <span className={`dash-time-end ${row.tone}`}>{row.end}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Row: Attendance Overview + Employee Roles */}
            <div className="dash-bottom-grid">
              <div className="dash-table-card">
                <div className="dash-table-header">
                  <strong>Attendance Overview</strong>
                  <div className="dash-table-controls">
                    <div className="dash-table-search">
                      <Search size={12} />
                      <span>Search for courses...</span>
                    </div>
                    <span className="dash-see-all">See All</span>
                  </div>
                </div>

                <div className="dash-table">
                  <div className="dash-table-row head">
                    <span>Employee</span>
                    <span>Project</span>
                    <span>Progress</span>
                    <span>Status</span>
                    <span>Action</span>
                  </div>

                  {attendanceRows.map((row) => (
                    <div className="dash-table-row" key={row.name}>
                      <div className="dash-emp-cell">
                        <span className="dash-check-box" />
                        <span className="dash-mini-avatar" style={{ background: row.bg }}>
                          {row.initials}
                        </span>
                        <div>
                          <strong>{row.name}</strong>
                          <small>Employee</small>
                        </div>
                      </div>
                      <span className="dash-muted-cell">{row.project}</span>
                      <div className="dash-progress-cell">
                        <div className="dash-segments">
                          {[25, 50, 75, 100].map((step) => (
                            <span
                              key={step}
                              className={row.progress >= step ? 'filled' : ''}
                            />
                          ))}
                        </div>
                        <small>{row.progress}%</small>
                      </div>
                      <span className={`dash-status-pill ${row.tone}`}>
                        • {row.status}
                      </span>
                      <MoreHorizontal size={14} className="dash-more" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="dash-roles-card">
                <div className="dash-roles-top">
                  <strong>Employee Roles</strong>
                  <MoreHorizontal size={14} />
                </div>

                <div className="dash-donut-wrap">
                  <svg viewBox="0 0 140 140" className="dash-donut-svg" aria-hidden="true">
                    <circle
                      cx="70"
                      cy="70"
                      r="52"
                      fill="none"
                      stroke="#f1f1f7"
                      strokeWidth="16"
                      strokeDasharray="245 327"
                      strokeLinecap="round"
                      transform="rotate(135 70 70)"
                    />
                    <circle
                      cx="70"
                      cy="70"
                      r="52"
                      fill="none"
                      stroke="url(#hirelyDonutGrad)"
                      strokeWidth="16"
                      strokeDasharray="175 327"
                      strokeLinecap="round"
                      transform="rotate(135 70 70)"
                    />
                    <defs>
                      <linearGradient id="hirelyDonutGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#5d4be8" />
                        <stop offset="100%" stopColor="#8d7df8" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="dash-donut-center">
                    <small>Total Employee</small>
                    <strong>2340</strong>
                  </div>
                </div>

                <div className="dash-roles-legend">
                  <span>
                    <i className="dot-purple" /> 202 Onsite
                  </span>
                  <span>
                    <i className="dot-light" /> 100 Remote
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-dashboard-fade" />
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const ease = [0.22, 1, 0.36, 1]

  return (
    <section className="hero-section">
      <div className="hero-mesh-bg" aria-hidden="true">
        <div className="hero-mesh-frame" />
      </div>

      <div className="hero-inner">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
        >
         <bold>Simple and integrated HR tools</bold>
        </motion.div>

        <h1 className="hero-title">
          <motion.span
            className="hero-title-line"
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease }}
          >
            Hirely, Simple
          </motion.span>
          <motion.span
            className="hero-title-line"
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease }}
          >
            and hassle-free
          </motion.span>
        </h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease }}
        >
          Simple payroll, integrated HR tools, and expert
          <br className="desktop-br" /> support, all in one place.
        </motion.p>

        <div className="hero-actions">
          <motion.a
            href="#contact"
            className="btn-lime"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease }}
          >
            Try Hirely for free
          </motion.a>
          <motion.a
            href="#contact"
            className="btn-white"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease }}
          >
            Book a demo
          </motion.a>
        </div>

        <HeroDashboard />
      </div>
    </section>
  )
}
