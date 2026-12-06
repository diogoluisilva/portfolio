import PropTypes from 'prop-types'
import { classNames } from '@/utils/classNames'
import styles from './Container.module.css'

/** Centres content at 90% of the viewport, up to a maximum width. */
export default function Container({ className, children }) {
  return <div className={classNames(styles.container, className)}>{children}</div>
}

Container.propTypes = { className: PropTypes.string, children: PropTypes.node }
