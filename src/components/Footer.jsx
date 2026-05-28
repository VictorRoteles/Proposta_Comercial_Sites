import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© 2026 Victor Roteles · Web Sites &amp; Marketing Digital</span>
      <span className={styles.right}>Proposta válida por 15 dias</span>
    </footer>
  )
}
