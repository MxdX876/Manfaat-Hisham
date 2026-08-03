import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useRef } from 'react'
import { HERO } from '../data/content'
import { BeamBackground } from './BeamBackground'
import { ScrollReveal } from './ui/ScrollReveal'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const rawY = useTransform(scrollYProgress, [0, 1], [0, 88])
  const rawScale = useTransform(scrollYProgress, [0, 1], [1, 0.96])
  const opacity = useTransform(scrollYProgress, [0, 0.78, 1], [1, 1, 0])
  const y = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.35 })
  const scale = useSpring(rawScale, {
    stiffness: 90,
    damping: 24,
    mass: 0.35,
  })

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-svh flex-col overflow-hidden border-b border-black/20 pt-20"
    >
      <BeamBackground />

      <div className="absolute inset-x-0 bottom-4 z-10 w-full px-4 sm:bottom-6 sm:px-6 lg:px-8">
        <ScrollReveal delay={0.18}>
          <motion.h1
            className="display-name text-center font-display"
            aria-label={HERO.name}
            style={
              shouldReduceMotion
                ? undefined
                : { y, scale, opacity, willChange: 'transform, opacity' }
            }
          >
            {HERO.name.split(' ').map((word) => (
              <span key={word} className="display-name-line">
                {word}
              </span>
            ))}
          </motion.h1>
        </ScrollReveal>
      </div>
    </section>
  )
}
