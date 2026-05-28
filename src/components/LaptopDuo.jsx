import { useRef, useEffect, useState, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { RoundedBox, Environment, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

// Single laptop model — lid angle controlled externally
function LaptopModel({ videoSrc, lidAngle, position, rotationY }) {
  const groupRef = useRef()
  const meshRef = useRef()
  const vidRef = useRef(null)

  useEffect(() => {
    const vid = document.createElement('video')
    vid.src = videoSrc
    vid.loop = true
    vid.muted = true
    vid.playsInline = true
    vid.crossOrigin = 'anonymous'
    vid.play().catch(() => {})
    vidRef.current = vid

    const t = new THREE.VideoTexture(vid)
    t.minFilter = THREE.LinearFilter
    t.magFilter = THREE.LinearFilter

    if (meshRef.current) {
      meshRef.current.material.map = t
      meshRef.current.material.needsUpdate = true
    }

    return () => {
      vid.pause()
      vid.src = ''
      t.dispose()
    }
  }, [videoSrc])

  const shellMat = { color: '#1a1a1e', metalness: 0.9, roughness: 0.15 }

  // lidAngle: 0 = fully closed (flat), Math.PI*0.75 = fully open
  const lidRad = lidAngle * (Math.PI / 180)

  return (
    <group ref={groupRef} position={position} rotation={[0, rotationY, 0]}>

      {/* BASE */}
      <group position={[0, 0, 0]}>
        <RoundedBox args={[3.0, 0.1, 1.9]} radius={0.04} smoothness={4}>
          <meshStandardMaterial {...shellMat} />
        </RoundedBox>

        {/* keyboard recess */}
        <mesh position={[0, 0.055, -0.1]}>
          <boxGeometry args={[2.65, 0.003, 1.35]} />
          <meshStandardMaterial color="#0e0e10" roughness={0.95} />
        </mesh>

        {/* key rows */}
        {[-0.42, -0.22, -0.02, 0.18].map((z, i) => (
          <mesh key={i} position={[0, 0.057, z - 0.1]}>
            <boxGeometry args={[2.4, 0.003, 0.12]} />
            <meshStandardMaterial color="#1c1c20" roughness={0.7} metalness={0.4} />
          </mesh>
        ))}

        {/* trackpad */}
        <RoundedBox args={[0.75, 0.003, 0.46]} radius={0.02} smoothness={3} position={[0, 0.056, 0.6 - 0.1]}>
          <meshStandardMaterial color="#18181c" metalness={0.7} roughness={0.3} />
        </RoundedBox>

        {/* feet */}
        {[[-1.3, -0.82], [1.3, -0.82], [-1.3, 0.8], [1.3, 0.8]].map(([x, z], i) => (
          <mesh key={i} position={[x, -0.058, z]}>
            <cylinderGeometry args={[0.045, 0.045, 0.014, 12]} />
            <meshStandardMaterial color="#0c0c0e" roughness={1} />
          </mesh>
        ))}
      </group>

      {/* HINGE */}
      <mesh position={[0, 0.05, -0.92]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.022, 0.022, 2.9, 16]} />
        <meshStandardMaterial color="#28282c" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* LID — pivots from hinge. lidRad=0 → closed flat, lidRad=PI*0.7 → open */}
      <group position={[0, 0.05, -0.92]} rotation={[-Math.PI / 2 + lidRad, 0, 0]}>
        <group position={[0, 0, 0.96]}>
          {/* outer shell */}
          <RoundedBox args={[3.0, 1.9, 0.07]} radius={0.05} smoothness={4}>
            <meshStandardMaterial {...shellMat} />
          </RoundedBox>

          {/* inner bezel */}
          <mesh position={[0, 0, 0.036]}>
            <boxGeometry args={[2.98, 1.88, 0.003]} />
            <meshStandardMaterial color="#0c0c0e" roughness={0.95} metalness={0.1} />
          </mesh>

          {/* screen */}
          <mesh ref={meshRef} position={[0, 0, 0.038]}>
            <planeGeometry args={[2.68, 1.66]} />
            <meshBasicMaterial toneMapped={false} />
          </mesh>

          {/* glare */}
          <mesh position={[-0.6, 0.44, 0.042]} rotation={[0, 0, 0]}>
            <planeGeometry args={[1.4, 1.9]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.015} depthWrite={false} />
          </mesh>

          {/* camera */}
          <mesh position={[0, 1.0, 0.038]}>
            <cylinderGeometry args={[0.014, 0.014, 0.01, 16]} />
            <meshStandardMaterial color="#111" roughness={0.6} />
          </mesh>
        </group>
      </group>

    </group>
  )
}

// Animated scene — manages two laptops
function Scene({ fromVideo, toVideo, phase }) {
  const leftTarget  = useRef(110)
  const rightTarget = useRef(110)
  const leftLidRef  = useRef(110)
  const rightLidRef = useRef(110)
  const [lids, setLids] = useState({ left: 110, right: 110 })

  useEffect(() => {
    if (phase === 'closing') {
      leftTarget.current  = 5
      rightTarget.current = 5
    } else if (phase === 'opening') {
      leftTarget.current  = 110
      rightTarget.current = 110
    } else {
      leftTarget.current  = 110
      rightTarget.current = 110
    }
  }, [phase])

  useFrame((_, delta) => {
    const ease = 1 - Math.pow(0.01, delta * 2)
    leftLidRef.current  += (leftTarget.current  - leftLidRef.current)  * ease
    rightLidRef.current += (rightTarget.current - rightLidRef.current) * ease
    setLids({ left: leftLidRef.current, right: rightLidRef.current })
  })

  return (
    <>
      {/* LEFT laptop — tilted left, closing during transition */}
      <LaptopModel
        videoSrc={fromVideo}
        lidAngle={lids.left}
        position={[-2.2, 0, 0.3]}
        rotationY={0.42}
      />
      {/* RIGHT laptop — tilted right, opening during transition */}
      <LaptopModel
        videoSrc={toVideo}
        lidAngle={lids.right}
        position={[2.2, 0, 0.3]}
        rotationY={-0.42}
      />
    </>
  )
}

export default function LaptopDuo({ fromVideo, toVideo, phase }) {
  return (
    <Canvas
      camera={{ position: [0, 2.2, 7.5], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[0, 5, 6]} intensity={1.2} />
      <pointLight position={[0, 1.5, 2]} intensity={6} color="#20ee44" distance={8} decay={2} />
      <directionalLight position={[-5, 2, 2]} intensity={0.35} color="#c8ff00" />
      <directionalLight position={[5, 2, 2]}  intensity={0.35} color="#c8ff00" />

      <Suspense fallback={null}>
        <Environment preset="city" />
        <Scene fromVideo={fromVideo} toVideo={toVideo} phase={phase} />
        <ContactShadows
          position={[0, -0.58, 0]}
          opacity={0.6}
          scale={14}
          blur={3.5}
          far={2}
          color="#000000"
        />
      </Suspense>
    </Canvas>
  )
}
