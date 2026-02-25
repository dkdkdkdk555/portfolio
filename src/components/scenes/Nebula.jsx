// Scene 5: 심우주 / 성운 — Education & License 섹션
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import starUrl from '../../assets/star.glb'

const StarCluster = ({ count, spread, color, size }) => {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * spread
      arr[i * 3 + 1] = (Math.random() - 0.5) * spread
      arr[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.4
    }
    return arr
  }, [count, spread])

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.01
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={size} color={color} transparent opacity={0.9} depthWrite={false} sizeAttenuation />
    </points>
  )
}

const StarModel = ({ position, scale, speed }) => {
  const { scene } = useGLTF(starUrl)
  const ref = useRef()

  const cloned = useMemo(() => scene.clone(true), [scene])

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * speed
  })

  return (
    <primitive ref={ref} object={cloned} position={position} scale={scale} />
  )
}

export const Nebula = () => {
  const nebulaRef1 = useRef()
  const nebulaRef2 = useRef()
  const nebulaRef3 = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (nebulaRef1.current) {
      nebulaRef1.current.rotation.z = t * 0.015
      nebulaRef1.current.material.opacity = 0.12 + Math.sin(t * 0.4) * 0.03
    }
    if (nebulaRef2.current) {
      nebulaRef2.current.rotation.z = -t * 0.01
      nebulaRef2.current.material.opacity = 0.08 + Math.sin(t * 0.3 + 1) * 0.02
    }
    if (nebulaRef3.current) {
      nebulaRef3.current.material.opacity = 0.18 + Math.sin(t * 0.5 + 2) * 0.05
    }
  })

  return (
    <group position={[0, 0, -60]}>
      {/* 성운 구름 레이어 1 (보라) */}
      <mesh ref={nebulaRef1} position={[0, 0, -5]}>
        <sphereGeometry args={[12, 32, 32]} />
        <meshStandardMaterial
          color="#5533aa"
          transparent opacity={0.12}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* 성운 구름 레이어 2 (파랑) */}
      <mesh ref={nebulaRef2} position={[2, 1, -4]}>
        <sphereGeometry args={[9, 24, 24]} />
        <meshStandardMaterial
          color="#2244cc"
          transparent opacity={0.08}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* 성운 코어 (밝은 핑크) */}
      <mesh ref={nebulaRef3} position={[0, 0, -3]}>
        <sphereGeometry args={[4, 24, 24]} />
        <meshStandardMaterial
          color="#cc4488"
          transparent opacity={0.18}
          side={THREE.BackSide}
          emissive="#441122"
          emissiveIntensity={0.5}
          depthWrite={false}
        />
      </mesh>

      {/* 별 클러스터들 */}
      <StarCluster count={300} spread={30} color="#ffffff" size={0.06} />
      <StarCluster count={150} spread={20} color="#aaccff" size={0.04} />
      <StarCluster count={80}  spread={15} color="#ffccaa" size={0.08} />

      {/* 성운 중심 별 */}
      <mesh position={[0, 0, -2]}>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#8844ff" emissiveIntensity={4} />
      </mesh>

      {/* 중성자성 / 펄서 빛기둥 */}
      <mesh position={[0, 0, -2]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.05, 0.05, 15, 8]} />
        <meshStandardMaterial color="#cc88ff" emissive="#aa44ff" emissiveIntensity={3} transparent opacity={0.6} />
      </mesh>

      {/* star.glb 별 */}
      <StarModel position={[8, 3, 2]}   scale={3} speed={0.05} />
      <StarModel position={[-7, -2, 4]} scale={3} speed={0.07} />
      <StarModel position={[4, -4, -6]} scale={3} speed={0.04} />

      {/* 빛 */}
      <pointLight position={[0, 0, -2]} intensity={6} color="#8844ff" distance={40} decay={1.8} />
      <pointLight position={[5, 3, 0]} intensity={2} color="#4488ff" distance={30} decay={2} />
    </group>
  )
}

useGLTF.preload(starUrl)
