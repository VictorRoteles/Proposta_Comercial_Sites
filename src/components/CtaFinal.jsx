import { motion } from 'framer-motion'
import Reveal from './Reveal'
import styles from './CtaFinal.module.css'

export default function CtaFinal() {
  return (
    <section className={styles.section} id="contact">
      <motion.div
        className={styles.orb}
        animate={{ scale: [1, 1.3, 1], opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Reveal>
        <h2 className={styles.big}>
          VAMOS<br /><span>COMEÇAR?</span>
        </h2>
      </Reveal>

      <Reveal delay={0.2} className={styles.contact}>
        <p className={styles.contactLabel}>Entre em contato</p>
        <a href="tel:+5547996363434" className={styles.contactLink}>(47) 99636-3434</a>
        <a href="mailto:contato.victorroteles@gmail.com" className={styles.contactLink}>
          contato.victorroteles@gmail.com
        </a>
      </Reveal>

      <Reveal delay={0.3}>
        <div className={styles.buttons}>
          <a
            href="https://wa.me/5547996363434?text=Ol%C3%A1!%20Tenho%20interesse%20na%20proposta%20comercial."
            className={styles.btn}
            target="_blank"
            rel="noopener noreferrer"
          >
            Falar no WhatsApp →
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.4}>
        <p className={styles.tagline}>Vamos juntos desenvolver seu projeto.</p>
      </Reveal>
    </section>
  )
}
