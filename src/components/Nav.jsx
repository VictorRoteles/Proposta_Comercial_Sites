import { motion } from 'framer-motion'
import styles from './Nav.module.css'

export default function Nav() {
  return (
    <motion.nav
      className={styles.nav}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <span className={styles.logo}>Victor Roteles</span>
      <span className={styles.tag}>Proposta Comercial · 2026</span>
    </motion.nav>
  )
}
