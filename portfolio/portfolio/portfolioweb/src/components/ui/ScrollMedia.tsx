import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { type ReactNode, useRef } from 'react'

interface ScrollMediaProps {
  children: ReactNode
  className?: string
}

export function ScrollMedia({ children, className = '' }: ScrollMediaProps) {
  const ref = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const rawY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])
  const rawScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.045, 1, 1.045])
  const y = useSpring(rawY, { stiffness: 100, damping: 26, mass: 0.35 })
  const scale = useSpring(rawScale, {
    stiffness: 100,
    damping: 26,
    mass: 0.35,
  })

  return (
    <div ref={ref} className={`h-full w-full overflow-hidden ${className}`}>
      <motion.div
        className={
          shouldReduceMotion
            ? 'relative h-full w-full'
            : 'relative -top-[5%] h-[110%] w-full'
        }
        style={
          shouldReduceMotion
            ? undefined
            : { y, scale, willChange: 'transform' }
        }
      >
        {children}
      </motion.div>
    </div>
  )
}
