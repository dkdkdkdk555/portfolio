// Scene 3: 목성과 소행성대 — Projects 섹션
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import jupiterUrl from '../../assets/jupiter.glb'

const Asteroid = ({ position, scale, speed }) => {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.x = clock.elapsedTime * speed
      ref.current.rotation.y = clock.elapsedTime * speed * 0.7
    }
  })
  return (
    <mesh ref={ref} position={position} scale={scale}>
      <dodecahedronGeometry args={[0.15, 0]} />
      <meshStandardMaterial color="#665544" roughness={1} />
    </mesh>
  )
}

export const Jupiter = () => {
  const { scene } = useGLTF(jupiterUrl)
  const jupiterRef = useRef()

  useFrame(({ clock }) => {
    if (jupiterRef.current) jupiterRef.current.rotation.y = clock.elapsedTime * 0.08
  })

  const asteroids = useMemo(() => (
    Array.from({ length: 60 }, (_, i) => {
      const angle = (i / 60) * Math.PI * 2
      const r = 6.5 + (Math.random() - 0.5) * 2.5
      return {
        position: [
          Math.sin(angle) * r,
          (Math.random() - 0.5) * 1.5,
          Math.cos(angle) * r * 0.5,
        ],
        scale: 0.5 + Math.random() * 1.5,
        speed: 0.3 + Math.random() * 0.8,
      }
    })
  ), [])

  return (
    <group position={[0, -3, -30]}>
      {/* GLB 목성 모델 */}
      <primitive
        ref={jupiterRef}
        object={scene}
        scale={3.5}
        castShadow
        receiveShadow
      />

      {/* 소행성대 */}
      {asteroids.map((a, i) => (
        <Asteroid key={i} {...a} />
      ))}

      {/* 조명 */}
      <pointLight position={[15, 3, 8]} intensity={5} color="#ffcc44" distance={80} decay={1.5} />
      <pointLight position={[0, 0, 0]} intensity={0.5} color="#c88b3a" distance={15} decay={2} />
    </group>
  )
}

useGLTF.preload(jupiterUrl)
