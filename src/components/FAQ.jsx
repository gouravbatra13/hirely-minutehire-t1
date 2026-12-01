import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import HirelyButton from './HirelyButton'

const faqs = [
  {
    question: 'What features are included in the HR management app?',
    answer:
      'Our app offers employee onboarding, leave management, attendance tracking, payroll integration, performance reviews, and document storage—everything you need to streamline your HR processes.',
  },
  {
    question: 'How do I get started on Hirely?',
    answer:
      'Sign up in minutes, import your team roster or connect your existing accounting tools, and invite employees to complete their profiles with guided onboarding.',
  },
  {
    question: 'Is the app suitable for small and medium-sized businesses?',
    answer:
      'Yes. Hirely is built for growing teams of all sizes, offering flexible workflows, automated payroll, and dedicated HR support without enterprise complexity.',
  },
  {
    question: 'Can I integrate this app with other tools we use?',
    answer:
      'Yes. Hirely connects seamlessly with major accounting software, pension schemes, calendars, and everyday workplace tools through plug-and-play integrations.',
  },
  {
    question: 'How secure is our employee data on this platform?',
    answer:
      'All employee records, payroll details, and documents are protected with enterprise-grade encryption, role-based access controls, and regular security audits.',
  },
]

export default function FAQ() {
  const [active, setActive] = useState(0)

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        <div className="faq-left">
          <motion.h2
            className="section-h2"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            Frequently asked
            <br />
            questions
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <HirelyButton href="#contact" variant="surface">
              Try Hirely
            </HirelyButton>
          </motion.div>
        </div>

        <div className="faq-right">
          {faqs.map((faq, index) => {
            const isOpen = active === index
            return (
              <div
                className={`faq-item ${isOpen ? 'active' : ''}`}
                key={faq.question}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setActive(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={`faq-chevron ${isOpen ? 'rotated' : ''}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-answer-collapse"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: 'easeOut' }}
                    >
                      <div className="faq-answer-card">{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
