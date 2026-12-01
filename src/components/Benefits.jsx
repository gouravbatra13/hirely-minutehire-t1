import { motion } from 'framer-motion'
import { Sparkles, Clock } from 'lucide-react'
import HirelyButton from './HirelyButton'
import './Benefits.css'

function IntegratedIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="11.5" cy="12" r="6.5" stroke="#1c2035" strokeWidth="1.8" />
      <circle cx="16.5" cy="16" r="6.5" stroke="#1c2035" strokeWidth="1.8" />
    </svg>
  )
}

const benefits = [
  {
    icon: IntegratedIcon,
    title: 'Fully Integrated',
    description:
      'Connects with all major accounting software and pension schemes.',
  },
  {
    icon: Sparkles,
    title: 'Expert Support',
    description:
      'Get fast, accurate help from HR and payroll professionals.',
  },
  {
    icon: Clock,
    title: 'Time-Saving',
    description:
      'Run payroll in minutes, onboard employees easily, automate tasks.',
  },
]

const ease = [0.22, 1, 0.36, 1]

export default function Benefits() {
  return (
    <section className="benefits-section" id="benefits">
      <div className="benefits-heading">
        <motion.span
          className="benefits-label"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease }}
        >
          Benefits
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.06, ease }}
        >
          Save time
          <br />
          Stay compliant
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.12, ease }}
        >
          Simple payroll, integrated HR tools, and expert
          <br className="benefits-desktop-break" /> support, all in one place.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.18, ease }}
        >
          <HirelyButton href="#contact" variant="dark">
            Try Hirely
          </HirelyButton>
        </motion.div>
      </div>

      <motion.div
        className="benefits-grid"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, delay: 0.1, ease }}
      >
        {benefits.map((item) => {
          const Icon = item.icon
          return (
            <div className="benefit-item" key={item.title}>
              <div className="benefit-icon">
                <Icon size={26} strokeWidth={1.7} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          )
        })}
      </motion.div>
    </section>
  )
}
