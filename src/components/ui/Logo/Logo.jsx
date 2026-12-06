import PropTypes from 'prop-types'
import styles from './Logo.module.css'

/** "DS" monogram. Strokes use currentColor; the accent node uses the accent token. */
export default function Logo({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 86 64"
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      <g className={styles.letters}>
        <path d="M8 12H26L36 22V42L26 52H8Z" />
        <path d="M78 12H56L48 20V28L56 32H68L76 36V44L68 52H48" />
      </g>
      <circle className={styles.node} cx="78" cy="12" r="5" />
    </svg>
  )
}

Logo.propTypes = { className: PropTypes.string }
