import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { type ReactNode, useRef } from 'react'

interface ScrollParallaxProps {
  children: ReactNode
  distance?: number
  className?: string
}

export function ScrollParallax({
  children,
  distance = 18,
  className = '',
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const rawY = useTransform(
    scrollYProgress,
    [0, 1],
    [distance, -distance],
  )
  const y = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.35 })

  return (
    <motion.div
      ref={ref}
      className={className}
      style={
        shouldReduceMotion ? undefined : { y, willChange: 'transform' }
      }
    >
      {children}
    </motion.div>
  )
}
