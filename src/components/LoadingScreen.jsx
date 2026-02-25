import { useEffect, useState } from 'react'

export const LoadingScreen = () => {
  const [progress, setProgress] = useState(0)
  const [dots, setDots] = useState('')

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => Math.min(prev + Math.random() * 15, 95))
    }, 200)
    const dotsInterval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.')
    }, 500)
    return () => { clearInterval(interval); clearInterval(dotsInterval) }
  }, [])

  return (
    <div className="fixed inset-0 bg-[#000008] flex flex-col items-center justify-center z-50">
      {/* 행성 아이콘 */}
      <div className="text-8xl mb-8 animate-pulse">🪐</div>

      <h2 className="text-blue-400 text-2xl font-bold mb-2 tracking-widest">
        SOLAR SYSTEM PORTFOLIO
      </h2>
      <p className="text-gray-500 text-sm mb-10">
        태양계를 탐험 중{dots}
      </p>

      {/* 프로그레스 바 */}
      <div className="w-64 h-1 bg-blue-950 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-400 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-blue-700 text-xs mt-3 font-mono">{Math.floor(progress)}%</p>
    </div>
  )
}
