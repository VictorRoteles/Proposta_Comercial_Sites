import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from './Reveal'
import SiteCarousel from './SiteCarousel'
import PlatformLogos from './PlatformLogos'
import styles from './Portfolio.module.css'

const projects = [
  {
    name: 'Casa da Geyse',
    type: 'Site Institucional',
    niche: 'Hospedagem',
    video: '/videos/Casa da Geyse.mp4',
    image: '/portfolio/casa-da-geyse.png',
  },
  {
    name: 'Clínica Gayatri',
    type: 'Site Institucional',
    niche: 'Estética',
    video: '/videos/Clínica Gayatri.mp4',
    image: '/portfolio/clinica-gayatri.png',
  },
  {
    name: 'Impacta Vet',
    type: 'Landing Page',
    niche: 'Veterinária',
    video: '/videos/Impactavet.mp4',
    image: '/portfolio/Impacta-vet.png',
  },
  {
    name: 'Tay Book Rural',
    type: 'Site Portfólio',
    niche: 'Fotografia',
    video: '/videos/Tay Book Rural.mp4',
    image: '/portfolio/tay-book-rural.png',
  },
  {
    name: 'UHUL Motors',
    type: 'Landing Page',
    niche: 'Veículos',
    video: '/videos/Uhul Motors.mp4',
    image: '/portfolio/Uhul Motors.png',
  },
  {
    name: 'Ádrian Cabeleireiro',
    type: 'Site Portfólio',
    niche: 'Beleza',
    video: '/videos/Ádrian Cabeleleiro.mp4',
    image: '/portfolio/casa-da-geyse.png',
  },
  {
    name: 'Atualiza Vet',
    type: 'Landing Page',
    niche: 'Veterinária',
    image: '/portfolio/Atualizavet.png',
  },
  {
    name: 'MVT Digital',
    type: 'Google Meu Negócio',
    niche: 'SEO Local',
    image: '/portfolio/MVT digital.png',
  },
  {
    name: 'Sabino Serralheria',
    type: 'Site Institucional',
    niche: 'Serviços',
    image: '/portfolio/sabino-serralheria.png',
  },
  {
    name: 'Serralheria Camargo',
    type: 'Site Institucional',
    niche: 'Serviços',
    image: '/portfolio/serralheria-camargo.png',
  },
]

export default function Portfolio() {
  return (
    <section className={styles.section} id="portfolio">

      {/* ── Header ── */}
      <div className={styles.header}>
        <Reveal>
          <p className={styles.label}>Portfólio</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className={styles.title}>
            Projetos que <span>transformam negócios</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className={styles.sub}>
            Cada site entregue com estratégia, design e resultado.
          </p>
        </Reveal>
      </div>

      {/* ── Scrolling carousel — full width ── */}
      <Reveal delay={0.15}>
        <div className={styles.carouselWrap}>
          <SiteCarousel projects={projects} />
        </div>
      </Reveal>

      {/* ── Platform logos carousel ── */}
      <Reveal delay={0.25}>
        <div className={styles.platformWrap}>
          <PlatformLogos />
        </div>
      </Reveal>

    </section>
  )
}
