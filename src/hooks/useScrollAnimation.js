import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * 요소가 뷰포트에 들어올 때 페이드인+슬라이드업 애니메이션을 적용합니다.
 * R3F ScrollControls의 html 오버레이 내 DOM 요소에 사용합니다.
 */
export const useScrollAnimation = () => {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return

    const elements = ref.current.querySelectorAll('[data-animate]')
    if (!elements.length) return

    // 초기 상태: 투명 + 아래로 30px
    gsap.set(elements, { opacity: 0, y: 30 })

    const observers = []

    elements.forEach((el, i) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            gsap.to(el, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: i * 0.1,
              ease: 'power3.out',
            })
            observer.unobserve(el)
          }
        },
        { threshold: 0.1 }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach(obs => obs.disconnect())
  }, [])

  return ref
}
