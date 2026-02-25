import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import * as THREE from 'three'

// 씬별 조명: 태양 광원을 기준으로 씬마다 색온도/강도 변화
const SCENE_LIGHTS = [
  { ambient: '#050510', ambientInt: 0.3, dir: '#fff8e8', dirInt: 1.8 },  // Scene 1: 지구
  { ambient: '#030308', ambientInt: 0.2, dir: '#ffee88', dirInt: 2.2 },  // Scene 2: 내행성
  { ambient: '#080500', ambientInt: 0.2, dir: '#ffcc44', dirInt: 1.5 },  // Scene 3: 목성
  { ambient: '#050408', ambientInt: 0.15, dir: '#ffdd66', dirInt: 1.2 }, // Scene 4: 토성
  { ambient: '#080512', ambientInt: 0.1, dir: '#8844ff', dirInt: 0.6 },  // Scene 5: 성운
]

export const SceneLighting = () => {
  const scroll = useScroll()
  const ambientRef = useRef()
  const dirRef = useRef()
  const cA = useRef(new THREE.Color())
  const cD = useRef(new THREE.Color())

  useFrame(() => {
    // offset이 NaN이거나 범위 밖일 경우 clamp
    const offset = isNaN(scroll.offset) ? 0 : Math.max(0, Math.min(scroll.offset, 1))
    const s = offset * (SCENE_LIGHTS.length - 1)
    const idx = Math.max(0, Math.min(Math.floor(s), SCENE_LIGHTS.length - 2))
    const t = Math.max(0, Math.min(s - idx, 1))
    const from = SCENE_LIGHTS[idx]
    const to   = SCENE_LIGHTS[idx + 1]

    if (!from || !to) return

    cA.current.lerpColors(new THREE.Color(from.ambient), new THREE.Color(to.ambient), t)
    cD.current.lerpColors(new THREE.Color(from.dir),     new THREE.Color(to.dir),     t)

    if (ambientRef.current) {
      ambientRef.current.color.copy(cA.current)
      ambientRef.current.intensity = from.ambientInt + (to.ambientInt - from.ambientInt) * t
    }
    if (dirRef.current) {
      dirRef.current.color.copy(cD.current)
      dirRef.current.intensity = from.dirInt + (to.dirInt - from.dirInt) * t
    }
  })

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.3} />
      <directionalLight ref={dirRef} position={[20, 5, 10]} intensity={1.8} castShadow
        shadow-mapSize={[2048, 2048]}
      />
    </>
  )
}
