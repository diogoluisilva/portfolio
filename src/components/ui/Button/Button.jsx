import PropTypes from 'prop-types'
import { classNames } from '@/utils/classNames'
import styles from './Button.module.css'

/** Renders a link when `href` is given, otherwise a button. */
export default function Button({
  variant = 'primary',
  href,
  external = false,
  className,
  children,
  ...rest
}) {
  const classes = classNames(styles.button, styles[variant], className)

  if (href) {
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a className={classes} href={href} {...externalProps} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'ghost']),
  href: PropTypes.string,
  external: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
}
