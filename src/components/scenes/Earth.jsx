// Scene 1: 지구 — Intro
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import earthUrl from '../../assets/earth.glb'

export const Earth = () => {
  const { scene } = useGLTF(earthUrl)
  const earthRef = useRef()
  const moonOrbitRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (earthRef.current)     earthRef.current.rotation.y = t * 0.05
    if (moonOrbitRef.current) moonOrbitRef.current.rotation.y = t * 0.12
  })

  return (
    <group position={[0, 0, 0]}>
      {/* GLB 지구 모델 */}
      <primitive
        ref={earthRef}
        object={scene}
        scale={2.5}
        castShadow
        receiveShadow
      />

      {/* 대기 외곽 림 글로우 */}
      <mesh>
        <sphereGeometry args={[2.88, 48, 48]} />
        <meshStandardMaterial
          color="#6699ff"
          transparent
          opacity={0.005}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* 달 궤도 */}
      <group ref={moonOrbitRef}>
        <mesh position={[5, 0.4, 0]}>
          <sphereGeometry args={[0.65, 32, 32]} />
          <meshStandardMaterial color="#aaaaaa" roughness={1} />
        </mesh>
      </group>

      {/* 태양광 */}
      <directionalLight position={[20, 5, 10]} intensity={2.5} color="#fff8e8" castShadow />
      <pointLight position={[-8, 0, -6]} intensity={0.4} color="#2244ff" distance={25} decay={2} />
    </group>
  )
}

useGLTF.preload(earthUrl)
