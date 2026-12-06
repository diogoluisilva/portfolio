import PropTypes from 'prop-types'
import Container from '@/components/layout/Container'
import styles from './Section.module.css'

/** Page section with a numbered heading, matching the banner/README style. */
export default function Section({ id, index, title, intro, children }) {
  return (
    <section id={id} className={styles.section}>
      <Container>
        <div className={styles.head}>
          <span className={styles.mark} aria-hidden="true" />
          <span className={styles.index} aria-hidden="true">
            {String(index).padStart(2, '0')}
          </span>
          <h2 className={styles.title}>{title}</h2>
          <span className={styles.rule} aria-hidden="true" />
        </div>
        {intro && <p className={styles.intro}>{intro}</p>}
        {children}
      </Container>
    </section>
  )
}

Section.propTypes = {
  id: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  intro: PropTypes.string,
  children: PropTypes.node,
}
