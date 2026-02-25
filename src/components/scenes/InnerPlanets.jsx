// Scene 2: 내행성 (수성·금성·화성) — Work 섹션
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

const Planet = ({ radius, color, emissive, orbitRadius, speed, offset, ringColor }) => {
  const orbitRef = useRef()
  const planetRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime + offset
    if (orbitRef.current) {
      orbitRef.current.position.x = Math.sin(t * speed) * orbitRadius
      orbitRef.current.position.z = Math.cos(t * speed) * orbitRadius * 0.4
    }
    if (planetRef.current) planetRef.current.rotation.y = t * 0.3
  })

  return (
    <group ref={orbitRef}>
      <mesh ref={planetRef} castShadow>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshStandardMaterial
          color={color}
          roughness={0.8}
          emissive={emissive}
          emissiveIntensity={0.1}
        />
      </mesh>
      {ringColor && (
        <mesh rotation-x={Math.PI / 6}>
          <torusGeometry args={[radius * 1.8, radius * 0.12, 4, 48]} />
          <meshStandardMaterial color={ringColor} transparent opacity={0.6} />
        </mesh>
      )}
    </group>
  )
}

export const InnerPlanets = () => {
  return (
    <group position={[0, 0, -15]}>
      {/* 수성 */}
      <Planet radius={0.4} color="#888888" emissive="#333333" orbitRadius={4} speed={0.6} offset={0} />
      {/* 금성 */}
      <Planet radius={0.7} color="#e8c87a" emissive="#7a5a00" orbitRadius={6.5} speed={0.4} offset={1.5} />
      {/* 화성 */}
      <Planet radius={0.55} color="#c1440e" emissive="#4a1a00" orbitRadius={9} speed={0.25} offset={3.0} />

      {/* 태양 (먼 거리) */}
      <mesh position={[18, 2, 5]}>
        <sphereGeometry args={[3.5, 32, 32]} />
        <meshStandardMaterial
          color="#ffdd44"
          emissive="#ff8800"
          emissiveIntensity={3}
        />
      </mesh>
      <pointLight position={[18, 2, 5]} intensity={6} color="#ffcc44" distance={80} decay={1.5} />

      {/* 궤도선 */}
      {[4, 6.5, 9].map((r, i) => (
        <mesh key={i} rotation-x={Math.PI / 2}>
          <torusGeometry args={[r, 0.01, 4, 80]} />
          <meshStandardMaterial color="#334455" transparent opacity={0.3} />
        </mesh>
      ))}
    </group>
  )
}
