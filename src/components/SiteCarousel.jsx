import { useState, useEffect, useRef } from 'react'
import styles from './SiteCarousel.module.css'

function CardMedia({ video, image, name, active }) {
  const vidRef = useRef(null)

  useEffect(() => {
    const v = vidRef.current
    if (!v) return
    if (active) {
      v.play().catch(() => {})
    } else {
      v.pause()
    }
  }, [active])

  if (video) {
    return (
      <video
        ref={vidRef}
        className={styles.media}
        src={video}
        loop
        muted
        playsInline
        poster={image}
      />
    )
  }
  return <img className={styles.media} src={image} alt={name} draggable={false} />
}

export default function SiteCarousel({ projects }) {
  const [active, setActive] = useState(0)
  const n = projects.length

  const prev = (active - 1 + n) % n
  const next = (active + 1) % n

  // auto-advance every 4s
  useEffect(() => {
    const id = setTimeout(() => setActive(next), 8000)
    return () => clearTimeout(id)
  }, [active, next])

  // visible: prev, active, next
  const visible = [
    { idx: prev,   pos: 'left'   },
    { idx: active, pos: 'center' },
    { idx: next,   pos: 'right'  },
  ]

  return (
    <div className={styles.scene}>
      {visible.map(({ idx, pos }) => {
        const p = projects[idx]
        return (
          <button
            key={`${pos}-${idx}`}
            className={`${styles.card} ${styles[pos]}`}
            onClick={() => pos !== 'center' && setActive(idx)}
            aria-label={p.name}
            tabIndex={pos === 'center' ? -1 : 0}
          >
            <CardMedia
              video={p.video}
              image={p.image}
              name={p.name}
              active={pos === 'center'}
            />
            {pos === 'center' && (
              <div className={styles.label}>
                <span className={styles.niche}>{p.niche}</span>
                <span className={styles.name}>{p.name}</span>
              </div>
            )}
          </button>
        )
      })}
    </div>
  )
}
