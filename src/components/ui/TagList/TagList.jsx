import PropTypes from 'prop-types'
import { classNames } from '@/utils/classNames'
import styles from './TagList.module.css'

export default function TagList({ tags, variant = 'default', className }) {
  return (
    <ul className={classNames(styles.list, styles[variant], className)}>
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  )
}

TagList.propTypes = {
  tags: PropTypes.arrayOf(PropTypes.string).isRequired,
  variant: PropTypes.oneOf(['default', 'main', 'soft', 'card']),
  className: PropTypes.string,
}
