import { ArrowRight } from 'lucide-react'

/**
 * Reusable Hirely CTA button matching the Framer slot-slide text
 * and diagonal arrow-swap hover animation without vertical lift.
 */
export default function HirelyButton({
  href = '#contact',
  children,
  variant = 'dark',
  showArrow = true,
  className = '',
  onClick,
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`hirely-btn hirely-btn--${variant} ${className}`.trim()}
    >
      <span className="hirely-btn-text-clip">
        <span className="hirely-btn-text-track">
          <span>{children}</span>
          <span aria-hidden="true">{children}</span>
        </span>
      </span>

      {showArrow && (
        <span className="hirely-btn-arrow-clip" aria-hidden="true">
          <ArrowRight size={16} strokeWidth={1.9} className="hirely-arrow-out" />
          <ArrowRight size={16} strokeWidth={1.9} className="hirely-arrow-in" />
        </span>
      )}
    </a>
  )
}
