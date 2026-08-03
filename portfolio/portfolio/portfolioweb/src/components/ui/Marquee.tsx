import { type ReactNode } from 'react'

interface MarqueeProps {
  children: ReactNode
  className?: string
}

export function Marquee({ children, className = '' }: MarqueeProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="marquee-track flex w-max gap-12">
        {children}
        {children}
      </div>
    </div>
  )
}
