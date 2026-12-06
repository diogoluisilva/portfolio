import PropTypes from 'prop-types'
import { classNames } from '@/utils/classNames'
import styles from './Pill.module.css'

export default function Pill({ variant = 'default', children }) {
  return <span className={classNames(styles.pill, styles[variant])}>{children}</span>
}

Pill.propTypes = {
  variant: PropTypes.oneOf(['default', 'accent']),
  children: PropTypes.node.isRequired,
}
