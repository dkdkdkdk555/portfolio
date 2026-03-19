import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ScrollControls, Scroll } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { Experience } from './components/Experience'
import { Overlay } from './components/Overlay'
import { LoadingScreen } from './components/LoadingScreen'

const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)

function App() {
  return (
    <div className="h-screen w-full bg-[#000008]">
      <Suspense fallback={<LoadingScreen />}>
        <Canvas
          camera={{ position: [0, 2, 5], fov: 50 }}
          gl={{ antialias: !isMobile, alpha: false, powerPreference: 'high-performance' }}
          shadows={!isMobile}
          dpr={isMobile ? 1 : [1, 2]}
        >
          <color attach="background" args={['#000008']} />

          {/* 기본 우주 조명 */}
          <ambientLight intensity={0.15} color="#050510" />
          <directionalLight
            position={[20, 5, 10]}
            intensity={1.8}
            color="#fff8e8"
            castShadow={!isMobile}
            shadow-mapSize={isMobile ? [512, 512] : [2048, 2048]}
          />

          {/* 5페이지 스크롤 컨트롤 */}
          <ScrollControls pages={5} damping={0.3}>
            {/* 3D 배경 씬 */}
            <Experience />

            {/* HTML 오버레이 */}
            <Scroll html>
              <Overlay />
            </Scroll>
          </ScrollControls>

          {/* 우주 분위기: 모바일에서는 postprocessing 생략 */}
          {!isMobile && (
            <EffectComposer>
              <Bloom
                intensity={1.2}
                luminanceThreshold={0.4}
                luminanceSmoothing={0.85}
              />
              <Vignette offset={0.3} darkness={0.8} />
            </EffectComposer>
          )}
        </Canvas>
      </Suspense>
    </div>
  )
}

export default App
