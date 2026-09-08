import { useEffect } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'

export function useMouseParallax(strength = 20) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 60, damping: 20 })
  const springY = useSpring(y, { stiffness: 60, damping: 20 })

  useEffect(() => {
    function handleMove(e: MouseEvent) {
      x.set((e.clientX / window.innerWidth - 0.5) * strength)
      y.set((e.clientY / window.innerHeight - 0.5) * strength)
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [x, y, strength])

  return { x: springX, y: springY }
}
