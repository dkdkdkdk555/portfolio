// 스크롤과 함께 우주를 유영하는 캐릭터
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useScroll, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import meUrl from '../../assets/me.glb'

// 카메라 경로와 동일한 기준 (Experience.jsx 참고)
const CHAR_PATH = [
  new THREE.Vector3(1, 0, 4),   // Scene 1: 지구 근처
  new THREE.Vector3(1, 1, -11),   // Scene 2: 내행성
  new THREE.Vector3(0, 1, -28),   // Scene 3: 목성
  new THREE.Vector3(2, 1, -40),   // Scene 4: 토성
  new THREE.Vector3(1, 0, -59),   // Scene 5: 성운
]

export const Me = () => {
  const { scene } = useGLTF(meUrl)
  const scroll = useScroll()
  const ref = useRef()
  const pos = useRef(new THREE.Vector3())

  const cloned = useMemo(() => scene.clone(true), [scene])

  useFrame(({ clock }, delta) => {
    const offset = isNaN(scroll.offset) ? 0 : Math.max(0, Math.min(scroll.offset, 1))
    const section = offset * (CHAR_PATH.length - 1)
    const idx = Math.max(0, Math.min(Math.floor(section), CHAR_PATH.length - 2))
    const t = section - idx

    pos.current.lerpVectors(CHAR_PATH[idx], CHAR_PATH[idx + 1], t)

    if (ref.current) {
      // 스크롤 기반 위치 이동
      ref.current.position.lerp(pos.current, delta * 2)

      const time = clock.elapsedTime

      // 부유 느낌: y 위아래 흔들림
      ref.current.position.y += Math.sin(time * 0.8) * 0.008

      // 우주 유영 회전: y축 천천히 지속 회전 + x/z 흔들림
      ref.current.rotation.y += delta * 0.4
      ref.current.rotation.x = Math.sin(time * 0.5) * 0.25
      ref.current.rotation.z = Math.sin(time * 0.35 + 1) * 0.2
    }
  })

  return (
    <primitive
      ref={ref}
      object={cloned}
      scale={0.47} // 사이즈
      position={CHAR_PATH[0].toArray()}
    />
  )
}

useGLTF.preload(meUrl)
