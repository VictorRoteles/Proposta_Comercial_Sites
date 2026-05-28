import { useEffect, useRef } from 'react'
import styles from './PlatformLogos.module.css'

const platforms = [
  { name: 'Wix',         logo: '/logos/wix.png',         invert: false, h: 44 },
  { name: 'WordPress',   logo: '/logos/wordpress.svg',   invert: false, h: 44 },
  { name: 'Hostinger',   logo: '/logos/hostinger.png',   invert: false, h: 44 },
  { name: 'Nuvemshop',   logo: '/logos/nuvemshop.png',   invert: true,  h: 72 },
  { name: 'Squarespace', logo: '/logos/squarespace.png', invert: true,  h: 72 },
  { name: 'Webflow',     logo: '/logos/webflow.png',     invert: false, h: 44 },
]

const CARD_W = 190 + 32
const SET_W  = platforms.length * CARD_W
const items  = [...platforms, ...platforms, ...platforms]

export default function PlatformLogos() {
  const trackRef = useRef(null)
  const posRef   = useRef(0)
  const rafRef   = useRef(null)
  const pausedRef = useRef(false)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    function animate() {
      if (!pausedRef.current) {
        posRef.current += 0.5
        if (posRef.current >= SET_W) posRef.current -= SET_W
        track.style.transform = `translateX(-${posRef.current}px)`
      }
      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <div className={styles.wrapper}>
      <p className={styles.label}>Plataformas que dominamos</p>
      <div
        className={styles.scene}
        onMouseEnter={() => { pausedRef.current = true }}
        onMouseLeave={() => { pausedRef.current = false }}
      >
        <div ref={trackRef} className={styles.track}>
          {items.map((p, i) => (
            <div key={i} className={styles.card}>
              <img
                src={p.logo}
                alt={p.name}
                className={styles.logo}
                style={{
                  height: p.h,
                  ...(p.invert ? { filter: 'invert(1) brightness(1.15)' } : {}),
                }}
                draggable={false}
              />
              <span className={styles.name}>{p.name}</span>
            </div>
          ))}
        </div>
        <div className={styles.fadeLeft} />
        <div className={styles.fadeRight} />
      </div>
    </div>
  )
}
