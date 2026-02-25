// Scene 4: 토성과 고리 — Career 섹션
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import saturnUrl from '../../assets/saturn_planet.glb'

export const Saturn = () => {
  const { scene } = useGLTF(saturnUrl)
  const saturnRef = useRef()
  const moonOrbit1 = useRef()
  const moonOrbit2 = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (saturnRef.current)  saturnRef.current.rotation.y = t * 0.06
    if (moonOrbit1.current) moonOrbit1.current.rotation.y = t * 0.2
    if (moonOrbit2.current) moonOrbit2.current.rotation.y = -t * 0.12
  })

  return (
    <group position={[0, 0, -45]}>
      {/* GLB 토성 모델 (본체 + 고리 포함) */}
      <primitive
        ref={saturnRef}
        object={scene}
        scale={3}
        castShadow
        receiveShadow
      />

      {/* 위성 타이탄 */}
      <group ref={moonOrbit1}>
        <mesh position={[9, 0, 0]}>
          <sphereGeometry args={[0.6, 24, 24]} />
          <meshStandardMaterial color="#cc9944" roughness={1} />
        </mesh>
      </group>

      {/* 위성 엔켈라두스 */}
      <group ref={moonOrbit2}>
        <mesh position={[7.5, 1, 0]}>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshStandardMaterial color="#eeeeff" roughness={0.3} metalness={0.2} />
        </mesh>
      </group>

      {/* 조명 */}
      <pointLight position={[20, 5, 12]} intensity={4.5} color="#ffcc44" distance={100} decay={1.3} />
      <ambientLight intensity={0.1} color="#334466" />
    </group>
  )
}

useGLTF.preload(saturnUrl)
