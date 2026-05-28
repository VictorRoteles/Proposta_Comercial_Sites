import { motion } from 'framer-motion'
import styles from './Hero.module.css'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

export default function Hero() {
  return (
    <section className={styles.hero}>
      <motion.p className={styles.eyebrow} {...fadeUp(0.2)}>
        Proposta Comercial · Web Sites &amp; Marketing Digital
      </motion.p>

      <motion.h1 className={styles.title} {...fadeUp(0.4)}>
        PROPOSTA<br /><span>COMERCIAL</span>
      </motion.h1>

      <motion.p className={styles.sub} {...fadeUp(0.6)}>
        Especialista em Web Sites e Marketing Digital com mais de 5 anos de experiência.
        Desenvolvendo presença digital estratégica para empresas que querem crescer no Google.
      </motion.p>

      <motion.div className={styles.cta} {...fadeUp(0.8)}>
        <a href="#pricing" className={styles.btnPrimary}>Ver Investimento ↓</a>
        <a href="#portfolio" className={styles.btnGhost}>Conhecer Portfólio</a>
      </motion.div>

      <motion.div className={styles.scroll} {...fadeUp(1.0)}>
        <span className={styles.scrollLine} />
        Role para explorar
      </motion.div>

      {/* animated background orb */}
      <motion.div
        className={styles.orb}
        animate={{ scale: [1, 1.15, 1], opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </section>
  )
}
