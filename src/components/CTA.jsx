import { motion } from 'framer-motion'
import HirelyButton from './HirelyButton'

const ease = [0.22, 1, 0.36, 1]

export default function CTA() {
  return (
    <section className="cta-section" id="contact">
      <div className="cta-card">
        <div className="cta-mesh-bg" aria-hidden="true" />

        <div className="cta-content">
          <span className="cta-eyebrow">Sign up</span>

          <motion.h2
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease }}
          >
            Start building a better
            <br />
            workflow
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease }}
          >
            Simple payroll, integrated HR tools, and expert
            <br className="desktop-br" /> support, all in one place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.14, ease }}
          >
            <HirelyButton href="#top" variant="white" showArrow={false}>
              Try Hirely for free
            </HirelyButton>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
