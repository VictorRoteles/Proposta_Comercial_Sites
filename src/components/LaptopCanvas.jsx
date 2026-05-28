import { useRef, useEffect, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { RoundedBox, Environment, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

function Screen({ videoSrc }) {
  const meshRef = useRef()
  const vidRef  = useRef()

  useEffect(() => {
    const vid = document.createElement('video')
    vid.src        = videoSrc
    vid.loop       = true
    vid.muted      = true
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

    return () => { vid.pause(); vid.src = ''; t.dispose() }
  }, [videoSrc])

  return (
    <mesh ref={meshRef} position={[0, 0.22, 0.047]}>
      <planeGeometry args={[3.08, 1.95]} />
      <meshBasicMaterial toneMapped={false} />
    </mesh>
  )
}

function Laptop({ videoSrc }) {
  const groupRef = useRef()
  const rotRef   = useRef(0)

  useFrame((state, delta) => {
    if (!groupRef.current) return
    // slow continuous Y rotation — full loop every ~12 seconds
    rotRef.current += delta * 0.52
    groupRef.current.rotation.y = rotRef.current
    // gentle float
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.06
  })

  const shell = { color: '#1c1c20', metalness: 0.92, roughness: 0.12 }
  const dark  = { color: '#111114', metalness: 0.7,  roughness: 0.25 }

  return (
    <group ref={groupRef} position={[0, 0, 0]}>

      {/* ══ LID ══ */}
      <group position={[0, 0.55, 0]}>
        <RoundedBox args={[3.5, 2.28, 0.075]} radius={0.06} smoothness={5}>
          <meshStandardMaterial {...shell} />
        </RoundedBox>

        {/* inner bezel */}
        <mesh position={[0, 0, 0.038]}>
          <boxGeometry args={[3.48, 2.26, 0.003]} />
          <meshStandardMaterial color="#0c0c0f" roughness={0.95} metalness={0.1} />
        </mesh>

        {/* screen */}
        <Screen videoSrc={videoSrc} />

        {/* subtle glare */}
        <mesh position={[-0.75, 0.5, 0.049]}>
          <planeGeometry args={[1.8, 2.28]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.016} depthWrite={false} />
        </mesh>

        {/* camera dot */}
        <mesh position={[0, 1.17, 0.041]}>
          <cylinderGeometry args={[0.016, 0.016, 0.01, 16]} />
          <meshStandardMaterial color="#111" roughness={0.6} />
        </mesh>

        {/* top edge highlight */}
        <mesh position={[0, 1.14, 0]}>
          <boxGeometry args={[3.5, 0.007, 0.078]} />
          <meshStandardMaterial color="#3c3c42" metalness={0.95} roughness={0.08} />
        </mesh>
      </group>

      {/* ══ HINGE ══ */}
      <mesh position={[0, -0.17, -0.01]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.026, 0.026, 3.4, 20]} />
        <meshStandardMaterial color="#2c2c32" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* ══ BASE ══ */}
      <group position={[0, -0.3, 0.07]}>
        <RoundedBox args={[3.5, 0.13, 2.18]} radius={0.045} smoothness={5}>
          <meshStandardMaterial {...shell} />
        </RoundedBox>

        {/* keyboard recess */}
        <mesh position={[0, 0.068, -0.16]}>
          <boxGeometry args={[3.1, 0.003, 1.65]} />
          <meshStandardMaterial color="#0d0d10" roughness={0.95} />
        </mesh>

        {/* key rows */}
        {[-0.55, -0.3, -0.05, 0.2].map((z, i) => (
          <mesh key={i} position={[0, 0.07, z - 0.16]}>
            <boxGeometry args={[2.85, 0.004, 0.15]} />
            <meshStandardMaterial color="#1e1e24" roughness={0.7} metalness={0.45} />
          </mesh>
        ))}

        {/* spacebar */}
        <mesh position={[0, 0.07, 0.46 - 0.16]}>
          <boxGeometry args={[1.15, 0.004, 0.13]} />
          <meshStandardMaterial color="#1e1e24" roughness={0.7} metalness={0.45} />
        </mesh>

        {/* trackpad */}
        <RoundedBox args={[0.9, 0.004, 0.56]} radius={0.025} smoothness={3}
          position={[0, 0.068, 0.74 - 0.16]}>
          <meshStandardMaterial color="#191920" metalness={0.78} roughness={0.26} />
        </RoundedBox>

        {/* feet */}
        {[[-1.5, -0.96], [1.5, -0.96], [-1.5, 0.94], [1.5, 0.94]].map(([x, z], i) => (
          <mesh key={i} position={[x, -0.072, z]}>
            <cylinderGeometry args={[0.05, 0.05, 0.016, 14]} />
            <meshStandardMaterial color="#0c0c0f" roughness={1} />
          </mesh>
        ))}

        {/* front chamfer highlight */}
        <mesh position={[0, -0.062, 1.02]}>
          <boxGeometry args={[3.5, 0.011, 0.038]} />
          <meshStandardMaterial color="#3c3c42" metalness={0.95} roughness={0.08} />
        </mesh>
      </group>
    </group>
  )
}

export default function LaptopCanvas({ videoSrc }) {
  return (
    <Canvas
      camera={{ position: [0, 0.28, 5.2], fov: 36 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[0, 5, 5]}   intensity={1.25} />
      <directionalLight position={[-5, 2, 3]}  intensity={0.45} color="#c8ff00" />
      <directionalLight position={[5, 2, -4]}  intensity={0.4}  color="#ffffff" />
      <directionalLight position={[0, -3, 3]}  intensity={0.1}  color="#1a3010" />

      <Suspense fallback={null}>
        <Environment preset="city" />
        <Laptop videoSrc={videoSrc} />
        <ContactShadows
          position={[0, -1.32, 0]}
          opacity={0.6}
          scale={10}
          blur={2.5}
          far={2.5}
          color="#000000"
        />
      </Suspense>
    </Canvas>
  )
}
