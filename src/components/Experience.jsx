import { useScroll } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { Earth } from './scenes/Earth'
import { InnerPlanets } from './scenes/InnerPlanets'
import { Jupiter } from './scenes/Jupiter'
import { Saturn } from './scenes/Saturn'
import { Nebula } from './scenes/Nebula'
import { Starfield } from './scenes/Starfield'
import { CosmicDust } from './scenes/CosmicDust'
import { Me } from './scenes/Me'

// 씬별 카메라 경로 (태양계)
const CAMERA_PATH = [
  { pos: new THREE.Vector3(0, 1, 8),    target: new THREE.Vector3(0, 0, 0) },    // Scene 1: 지구
  { pos: new THREE.Vector3(2, 2, -10),  target: new THREE.Vector3(0, 0, -15) },  // Scene 2: 내행성
  { pos: new THREE.Vector3(-4, 2, -24), target: new THREE.Vector3(0, 0, -30) },  // Scene 3: 목성
  { pos: new THREE.Vector3(5, 3, -39),  target: new THREE.Vector3(0, 0, -45) },  // Scene 4: 토성
  { pos: new THREE.Vector3(0, 2, -54),  target: new THREE.Vector3(0, 0, -60) },  // Scene 5: 성운
]

export const Experience = () => {
  const scroll = useScroll()
  const targetPos = useRef(new THREE.Vector3())
  const targetLook = useRef(new THREE.Vector3())

  useFrame((state, delta) => {
    const offset = isNaN(scroll.offset) ? 0 : Math.max(0, Math.min(scroll.offset, 1))
    const section = offset * (CAMERA_PATH.length - 1)
    const idx = Math.max(0, Math.min(Math.floor(section), CAMERA_PATH.length - 2))
    const t = Math.max(0, Math.min(section - idx, 1))

    if (!CAMERA_PATH[idx] || !CAMERA_PATH[idx + 1]) return

    targetPos.current.lerpVectors(CAMERA_PATH[idx].pos, CAMERA_PATH[idx + 1].pos, t)
    targetLook.current.lerpVectors(CAMERA_PATH[idx].target, CAMERA_PATH[idx + 1].target, t)

    state.camera.position.lerp(targetPos.current, delta * 2)
    state.camera.lookAt(targetLook.current)
  })

  return (
    <group>
      {/* 우주 공간 — 안개 없음 */}

      {/* 배경 별하늘 */}
      <Starfield />

      {/* 씬별 3D 오브젝트 */}
      <Earth />         {/* Scene 1: 지구 (z=0) */}
      <InnerPlanets />  {/* Scene 2: 내행성 (z=-15) */}
      <Jupiter />       {/* Scene 3: 목성 (z=-30) */}
      <Saturn />        {/* Scene 4: 토성 (z=-45) */}
      <Nebula />        {/* Scene 5: 성운 (z=-60) */}

      {/* 스크롤과 함께 유영하는 캐릭터 */}
      <Me />

      {/* 성간 먼지 파티클 */}
      <CosmicDust />
    </group>
  )
}
