// 우주 먼지 / 성간물질 파티클
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'

export const CosmicDust = () => {
  const meshRef = useRef()

  const { positions, speeds } = useMemo(() => {
    const count = 400
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 25
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12
      positions[i * 3 + 2] = -Math.random() * 65
      speeds[i] = 0.001 + Math.random() * 0.003
    }
    return { positions, speeds }
  }, [])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const pos = meshRef.current.geometry.attributes.position.array
    const t = clock.elapsedTime

    for (let i = 0; i < 400; i++) {
      // 카메라 전진 방향으로 흘러가는 효과
      pos[i * 3 + 2] += speeds[i] * 2
      pos[i * 3]     += Math.sin(t * 0.2 + i) * 0.002
      if (pos[i * 3 + 2] > 10) {
        pos[i * 3 + 2] = -65
      }
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#aabbff"
        transparent
        opacity={0.4}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  )
}
