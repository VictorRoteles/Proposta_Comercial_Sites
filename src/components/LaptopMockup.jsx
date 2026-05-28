import { useRef } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import styles from './LaptopMockup.module.css'

export default function LaptopMockup({ videoSrc }) {
  const wrapRef = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 100, damping: 18 })
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 100, damping: 18 })

  function onMove(e) {
    const r = wrapRef.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  function onLeave() { mx.set(0); my.set(0) }

  return (
    <div className={styles.scene} ref={wrapRef} onMouseMove={onMove} onMouseLeave={onLeave}>

      {/* glow behind */}
      <div className={styles.glow} />

      {/* back laptop — blurred depth */}
      <div className={styles.backLaptop}>
        <div className={styles.lid}>
          <div className={styles.cameraBar}><div className={styles.cameraDot} /></div>
          <div className={styles.screen} />
        </div>
        <div className={styles.hinge} />
        <div className={styles.base}>
          <div className={styles.kbArea}><div className={styles.kbRows}>{[0,1,2].map(i=><div key={i} className={styles.kbRow}/>)}<div className={styles.spacebar}/></div></div>
        </div>
      </div>

      {/* front laptop */}
      <motion.div
        className={styles.laptopWrap}
        style={{ rotateX: rotX, rotateY: rotY }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className={styles.laptopFloat}
          animate={{ y: [0, -9, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* LID */}
          <div className={styles.lid}>
            <div className={styles.cameraBar}><div className={styles.cameraDot} /></div>
            <div className={styles.screen}>
              <div className={styles.glare} />
              <div className={styles.scanlines} />
              <div className={styles.screenGlow} />
              {/* video */}
              <motion.video
                key={videoSrc}
                src={videoSrc}
                className={styles.screenVideo}
                autoPlay loop muted playsInline
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
              />
            </div>
          </div>

          {/* HINGE */}
          <div className={styles.hinge} />

          {/* BASE */}
          <div className={styles.base}>
            <div className={styles.kbArea}>
              <div className={styles.kbRows}>
                {[0,1,2,3].map(i => <div key={i} className={styles.kbRow} />)}
                <div className={styles.spacebar} />
              </div>
              <div className={styles.trackpad} />
            </div>
          </div>
        </motion.div>

        {/* surface shadow */}
        <div className={styles.shadow} />
      </motion.div>

    </div>
  )
}
