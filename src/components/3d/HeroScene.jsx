import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'

function ParticleField({ count }) {
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const seed = index * 2.399963
      const radius = 2.2 + ((index * 17) % 70) / 10
      values[index * 3] = Math.cos(seed) * radius
      values[index * 3 + 1] = Math.sin(seed) * radius * 0.65
      values[index * 3 + 2] = -4 - ((index * 13) % 80) / 10
    }
    return values
  }, [count])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#c0c0c0"
        size={0.018}
        sizeAttenuation
        transparent
        opacity={0.48}
        depthWrite={false}
      />
    </points>
  )
}

function CameraForm() {
  const lensRef = useRef(null)

  useFrame((_, delta) => {
    if (lensRef.current) lensRef.current.rotation.z += delta * 0.08
  })

  return (
    <group position={[3.85, 0.5, -2.6]} rotation={[0.12, -0.22, -0.1]}>
      <mesh>
        <boxGeometry args={[1.22, 0.82, 0.34]} />
        <meshStandardMaterial
          color="#242831"
          metalness={0.76}
          roughness={0.34}
          transparent
          opacity={0.7}
        />
      </mesh>
      <mesh position={[0, 0, 0.19]}>
        <torusGeometry args={[0.34, 0.075, 12, 48]} />
        <meshStandardMaterial color="#aeb6c0" metalness={0.88} roughness={0.24} />
      </mesh>
      <group ref={lensRef} position={[0, 0, 0.2]}>
        <mesh>
          <torusGeometry args={[0.235, 0.018, 8, 48]} />
          <meshStandardMaterial
            color="#ff6b35"
            emissive="#6c1c08"
            emissiveIntensity={0.55}
            metalness={0.6}
            roughness={0.28}
          />
        </mesh>
        <mesh position={[0, 0, -0.012]}>
          <circleGeometry args={[0.19, 40]} />
          <meshBasicMaterial color="#11151b" transparent opacity={0.88} />
        </mesh>
      </group>
      <mesh position={[-0.42, 0.48, 0]}>
        <boxGeometry args={[0.26, 0.16, 0.3]} />
        <meshStandardMaterial color="#606a75" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  )
}

function OrbitingRings() {
  const groupRef = useRef(null)

  useFrame((_, delta) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += delta * 0.045
    groupRef.current.rotation.x += delta * 0.018
  })

  return (
    <group ref={groupRef} position={[-4.7, 1.7, -3.4]} rotation={[0.8, 0.25, 0.5]}>
      <mesh>
        <torusGeometry args={[0.78, 0.012, 8, 88]} />
        <meshStandardMaterial color="#aeb6c0" metalness={0.82} roughness={0.35} />
      </mesh>
      <mesh rotation={[0.8, 0.5, 0.1]}>
        <torusGeometry args={[0.56, 0.009, 8, 72]} />
        <meshStandardMaterial
          color="#ff6b35"
          emissive="#5e1b09"
          emissiveIntensity={0.65}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
    </group>
  )
}

function Scene({ count, prefersReducedMotion }) {
  const rigRef = useRef(null)

  useFrame(({ pointer, clock }) => {
    if (prefersReducedMotion || !rigRef.current) return
    rigRef.current.rotation.y += (pointer.x * 0.1 - rigRef.current.rotation.y) * 0.025
    rigRef.current.rotation.x += (-pointer.y * 0.06 - rigRef.current.rotation.x) * 0.025
    rigRef.current.position.y = Math.sin(clock.elapsedTime * 0.24) * 0.035
  })

  return (
    <>
      <ambientLight intensity={0.76} />
      <pointLight color="#ff6b35" intensity={18} distance={13} position={[4, 2, 1]} />
      <pointLight color="#b4c5dc" intensity={12} distance={15} position={[-5, 1, 1]} />
      <directionalLight color="#f4f0e9" intensity={1.15} position={[0, 5, 4]} />
      <ParticleField count={count} />
      <group ref={rigRef}>
        {!prefersReducedMotion && (
          <Float speed={0.55} rotationIntensity={0.05} floatIntensity={0.08}>
            <CameraForm />
          </Float>
        )}
        {!prefersReducedMotion && <OrbitingRings />}
        {prefersReducedMotion && <CameraForm />}
        {prefersReducedMotion && <OrbitingRings />}
      </group>
    </>
  )
}

function HeroScene({ eventSource, prefersReducedMotion }) {
  const [isSmallScreen, setIsSmallScreen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const sceneRef = useRef(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 700px)')
    const updateScreenSize = () => setIsSmallScreen(mediaQuery.matches)
    updateScreenSize()
    mediaQuery.addEventListener('change', updateScreenSize)
    return () => mediaQuery.removeEventListener('change', updateScreenSize)
  }, [])

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting)
    }, { rootMargin: '120px' })

    observer.observe(scene)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={sceneRef} className="hero-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 38 }}
        dpr={isSmallScreen ? 1 : [1, 1.35]}
        frameloop={prefersReducedMotion || !isVisible ? 'demand' : 'always'}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
        eventSource={eventSource}
        eventPrefix="client"
        fallback={<span className="hero-scene__fallback">3D scene unavailable</span>}
      >
        <Scene count={isSmallScreen ? 42 : 104} prefersReducedMotion={prefersReducedMotion} />
      </Canvas>
    </div>
  )
}

export default HeroScene
