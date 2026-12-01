import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const quoteText =
  'Hirely has redefined the way I manage recruitment, employee engagement, and HR workflows.'

const quoteChars = quoteText.split('')
const springEase = [0.22, 1, 0.36, 1]

function ScrubChar({ char, index, total, progress }) {
  const start = (index / total) * 0.78
  const end = start + 0.14
  const opacity = useTransform(progress, [start, end], [0.2, 1])

  return (
    <motion.span style={{ opacity }} className="scrub-char">
      {char}
    </motion.span>
  )
}

export default function Testimonial() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 88%', 'start 32%'],
  })

  return (
    <section className="testimonial-section" id="testimonial" ref={sectionRef}>
      <div className="testimonial-mesh-bg" aria-hidden="true" />

      <div className="testimonial-content">
        <motion.div
          className="testimonial-quote-icon"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: springEase }}
        >
          <svg width="46" height="36" viewBox="0 0 46 36" fill="none">
            <path
              d="M0 36V19.6C0 8.5 6.4 1.9 18.8 0L20.5 6.8C13.6 8.3 10.4 12.1 10.1 17.8H19V36H0ZM26.5 36V19.6C26.5 8.5 32.9 1.9 45.3 0L46 6.8C39.1 8.3 36.9 12.1 36.6 17.8H45.5V36H26.5Z"
              fill="#1c2035"
            />
          </svg>
        </motion.div>

        <h3 className="testimonial-quote" aria-label={quoteText}>
          {quoteChars.map((char, idx) => (
            <ScrubChar
              key={idx}
              char={char}
              index={idx}
              total={quoteChars.length}
              progress={scrollYProgress}
            />
          ))}
        </h3>

        <motion.div
          className="testimonial-author-row"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: springEase }}
        >
          <span className="testimonial-brand">
            attracts <span className="brand-dot">⊙</span>
          </span>
          <span className="testimonial-divider" aria-hidden="true" />
          <div className="testimonial-person">
            <strong>Leo Geidt</strong>
            <span>Founder</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
