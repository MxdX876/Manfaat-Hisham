import { motion, useReducedMotion } from 'framer-motion'

interface TagChipProps {
  label: string
  index?: number
  animate?: boolean
}

export function TagChip({ label, index = 0, animate = true }: TagChipProps) {
  const shouldReduceMotion = useReducedMotion()

  const chip = (
    <span className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-text-secondary transition-all duration-300 hover:border-accent-from/40 hover:text-text-primary glow-hover">
      {label}
    </span>
  )

  if (!animate || shouldReduceMotion) {
    return chip
  }

  return (
    <motion.span
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      {chip}
    </motion.span>
  )
}
