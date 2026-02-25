// 우주 배경 — 항상 보이는 배경 별들과 먼 은하
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export const Starfield = () => {
  const bgStarsRef = useRef()

  const bgPositions = useMemo(() => {
    const count = 2000
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 80 + Math.random() * 20
      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (bgStarsRef.current) {
      bgStarsRef.current.rotation.y = clock.elapsedTime * 0.003
    }
  })

  return (
    <group>
      {/* 배경 별들 (구 형태로 배치) */}
      <points ref={bgStarsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[bgPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.15} color="#ffffff" transparent opacity={0.8} depthWrite={false} sizeAttenuation />
      </points>

      {/* 은하수 띠 */}
      <mesh rotation-x={Math.PI / 4} rotation-z={Math.PI / 6}>
        <torusGeometry args={[70, 12, 8, 64]} />
        <meshStandardMaterial
          color="#8899cc"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* 우주 배경색 구 */}
      <mesh>
        <sphereGeometry args={[100, 32, 32]} />
        <meshStandardMaterial color="#000008" side={THREE.BackSide} />
      </mesh>
    </group>
  )
}
